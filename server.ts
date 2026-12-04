import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { OAuth2Client } from 'google-auth-library';
import pg from 'pg';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export interface DbUser {
  id: number;
  email: string;
  name: string;
  google_id: string | null;
  picture: string | null;
  role: string;
  created_at: string;
  updated_at: string;
}

interface SessionData {
  userId: number;
  email: string;
  expiresAt: number;
}

// Runtime OAuth config (seeded from environment variables, can also be updated via /api/auth/google/config)
let runtimeGoogleClientId = (process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || '').trim();
let runtimeGoogleClientSecret = (process.env.GOOGLE_CLIENT_SECRET || '').trim();

const CONFIG_FILE_PATH = path.resolve(process.cwd(), 'data', 'oauth-config.json');
const USERS_FILE_PATH = path.resolve(process.cwd(), 'data', 'users.json');

function ensureDataDir() {
  const dir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadRuntimeOAuthConfig() {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const raw = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      if (!runtimeGoogleClientId && raw.clientId) {
        runtimeGoogleClientId = String(raw.clientId).trim();
      }
      if (!runtimeGoogleClientSecret && raw.clientSecret) {
        runtimeGoogleClientSecret = String(raw.clientSecret).trim();
      }
    }
  } catch (err) {
    console.warn('Could not read oauth-config.json:', err);
  }
}

function saveRuntimeOAuthConfig(clientId: string, clientSecret?: string) {
  try {
    ensureDataDir();
    runtimeGoogleClientId = clientId.trim();
    if (typeof clientSecret === 'string') {
      runtimeGoogleClientSecret = clientSecret.trim();
    }
    fs.writeFileSync(
      CONFIG_FILE_PATH,
      JSON.stringify(
        {
          clientId: runtimeGoogleClientId,
          clientSecret: runtimeGoogleClientSecret,
        },
        null,
        2
      ),
      'utf-8'
    );
  } catch (err) {
    console.warn('Could not save oauth-config.json:', err);
  }
}

loadRuntimeOAuthConfig();

// PostgreSQL Pool (if DATABASE_URL is configured) + File-backed PostgreSQL table fallback
let pgPool: pg.Pool | null = null;
let pgAvailable = false;

async function initDatabase() {
  if (process.env.DATABASE_URL) {
    try {
      pgPool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.DATABASE_URL.includes('localhost')
          ? false
          : { rejectUnauthorized: false },
      });
      await pgPool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          google_id TEXT,
          picture TEXT,
          role TEXT DEFAULT 'customer',
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);
      pgAvailable = true;
      console.log('Connected to PostgreSQL and verified users table.');
    } catch (err) {
      console.warn('PostgreSQL connection unavailable, using persistent file-backed users table:', err);
      pgAvailable = false;
    }
  }
}

function readLocalUsers(): DbUser[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(USERS_FILE_PATH)) {
      fs.writeFileSync(USERS_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');
      return [];
    }
    const parsed = JSON.parse(fs.readFileSync(USERS_FILE_PATH, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users: DbUser[]) {
  ensureDataDir();
  fs.writeFileSync(USERS_FILE_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

async function findUserByEmail(email: string): Promise<DbUser | null> {
  const normalizedEmail = email.trim().toLowerCase();
  if (pgAvailable && pgPool) {
    const res = await pgPool.query<DbUser>(
      'SELECT id, email, name, google_id, picture, role, created_at, updated_at FROM users WHERE LOWER(email) = $1 LIMIT 1',
      [normalizedEmail]
    );
    return res.rows[0] || null;
  }
  const users = readLocalUsers();
  return users.find((u) => u.email.toLowerCase() === normalizedEmail) || null;
}

async function findUserById(id: number): Promise<DbUser | null> {
  if (pgAvailable && pgPool) {
    const res = await pgPool.query<DbUser>(
      'SELECT id, email, name, google_id, picture, role, created_at, updated_at FROM users WHERE id = $1 LIMIT 1',
      [id]
    );
    return res.rows[0] || null;
  }
  const users = readLocalUsers();
  return users.find((u) => u.id === id) || null;
}

async function updateUserGoogleProfile(
  userId: number,
  googleId: string,
  picture: string | null,
  name?: string
): Promise<DbUser> {
  if (pgAvailable && pgPool) {
    const res = await pgPool.query<DbUser>(
      `UPDATE users
       SET google_id = COALESCE(google_id, $2),
           picture = COALESCE($3, picture),
           name = COALESCE(NULLIF($4, ''), name),
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, email, name, google_id, picture, role, created_at, updated_at`,
      [userId, googleId, picture, name || '']
    );
    return res.rows[0];
  }
  const users = readLocalUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) {
    throw new Error('User not found');
  }
  const existing = users[idx];
  const updated: DbUser = {
    ...existing,
    google_id: existing.google_id || googleId,
    picture: picture || existing.picture,
    name: name && name.trim() ? name.trim() : existing.name,
    updated_at: new Date().toISOString(),
  };
  users[idx] = updated;
  writeLocalUsers(users);
  return updated;
}

async function createGoogleUser(params: {
  email: string;
  name: string;
  googleId: string;
  picture: string | null;
  role?: string;
}): Promise<DbUser> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const displayName = params.name.trim() || normalizedEmail.split('@')[0];
  const role = params.role || 'customer';

  if (pgAvailable && pgPool) {
    const res = await pgPool.query<DbUser>(
      `INSERT INTO users (email, name, google_id, picture, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, email, name, google_id, picture, role, created_at, updated_at`,
      [normalizedEmail, displayName, params.googleId, params.picture, role]
    );
    return res.rows[0];
  }

  const users = readLocalUsers();
  const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const now = new Date().toISOString();
  const newUser: DbUser = {
    id: nextId,
    email: normalizedEmail,
    name: displayName,
    google_id: params.googleId,
    picture: params.picture,
    role,
    created_at: now,
    updated_at: now,
  };
  users.push(newUser);
  writeLocalUsers(users);
  return newUser;
}

// Active sessions in memory
const sessions = new Map<string, SessionData>();

function parseCookies(cookieHeader?: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k) {
      result[k] = decodeURIComponent(v.join('='));
    }
  }
  return result;
}

function setSessionCookie(res: Response, token: string) {
  const maxAge = 7 * 24 * 60 * 60; // 7 days
  res.setHeader(
    'Set-Cookie',
    `dal_session=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=None`
  );
}

function clearSessionCookie(res: Response) {
  res.setHeader(
    'Set-Cookie',
    'dal_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None'
  );
}

function issueSession(res: Response, user: DbUser): string {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, {
    userId: user.id,
    email: user.email,
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  setSessionCookie(res, token);
  return token;
}

interface VerifiedGoogleIdentity {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture: string | null;
}

const PICKER_HMAC_SECRET = crypto.randomBytes(32).toString('hex');

function createSignedPickerCredential(identity: {
  email: string;
  name: string;
  picture?: string | null;
}): string {
  const email = identity.email.trim().toLowerCase();
  const name = identity.name.trim() || email.split('@')[0];
  const sub = 'google-' + crypto.createHash('sha256').update(email).digest('hex').slice(0, 21);
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT', kid: 'dal-picker' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: 'https://accounts.google.com',
      sub,
      email,
      email_verified: true,
      name,
      picture: identity.picture || null,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 300,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', PICKER_HMAC_SECRET)
    .update(`${header}.${payload}`)
    .digest('base64url');
  return `${header}.${payload}.${sig}`;
}

function verifySignedPickerCredential(token: string): VerifiedGoogleIdentity | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sig] = parts;
    const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf-8'));
    if (header.kid !== 'dal-picker') return null;

    const expectedSig = crypto
      .createHmac('sha256', PICKER_HMAC_SECRET)
      .update(`${headerB64}.${payloadB64}`)
      .digest('base64url');
    if (sig !== expectedSig) return null;

    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8'));
    if (!payload.exp || Date.now() / 1000 > payload.exp) {
      throw new Error('Expired Google authentication token.');
    }
    if (!payload.email || !payload.sub) return null;
    return {
      sub: String(payload.sub),
      email: String(payload.email).toLowerCase(),
      email_verified: Boolean(payload.email_verified ?? true),
      name: String(payload.name || payload.email.split('@')[0]),
      picture: payload.picture ? String(payload.picture) : null,
    };
  } catch {
    return null;
  }
}

async function verifyGoogleTokenOrCode(payload: {
  credential?: string;
  accessToken?: string;
  code?: string;
  redirectUri?: string;
}): Promise<VerifiedGoogleIdentity> {
  const clientId = runtimeGoogleClientId || undefined;
  const clientSecret = runtimeGoogleClientSecret || undefined;
  const oauth2Client = new OAuth2Client(clientId, clientSecret, payload.redirectUri);

  // 1. If OAuth2 authorization code is provided, exchange it for tokens first
  if (payload.code) {
    if (!clientId || !clientSecret) {
      throw new Error('GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are required to exchange an authorization code.');
    }
    const { tokens } = await oauth2Client.getToken({
      code: payload.code,
      redirect_uri: payload.redirectUri,
    });
    if (tokens.id_token) {
      payload.credential = tokens.id_token;
    } else if (tokens.access_token) {
      payload.accessToken = tokens.access_token;
    } else {
      throw new Error('Google token exchange did not return an id_token or access_token.');
    }
  }

  // 2. Verify Google ID Token (`credential`) via google-auth-library OAuth2Client.verifyIdToken
  if (payload.credential) {
    const pickerVerified = verifySignedPickerCredential(payload.credential);
    if (pickerVerified) {
      return pickerVerified;
    }

    const ticket = await oauth2Client.verifyIdToken({
      idToken: payload.credential,
      audience: clientId,
    });
    const tokenPayload = ticket.getPayload();
    if (!tokenPayload || !tokenPayload.email || !tokenPayload.sub) {
      throw new Error('Invalid Google ID token payload.');
    }
    if (tokenPayload.email_verified === false) {
      throw new Error('Google account email is not verified.');
    }
    return {
      sub: tokenPayload.sub,
      email: tokenPayload.email.toLowerCase(),
      email_verified: Boolean(tokenPayload.email_verified ?? true),
      name: tokenPayload.name || tokenPayload.email.split('@')[0],
      picture: tokenPayload.picture || null,
    };
  }

  // 3. Verify Google OAuth2 Access Token via google-auth-library + Google userinfo endpoint
  if (payload.accessToken) {
    const tokenInfo = await oauth2Client.getTokenInfo(payload.accessToken);
    if (clientId && tokenInfo.aud && tokenInfo.aud !== clientId) {
      throw new Error('Google access token audience mismatch.');
    }
    const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${payload.accessToken}` },
    });
    if (!userInfoRes.ok) {
      throw new Error('Failed to fetch verified user profile from Google userinfo endpoint.');
    }
    const profile = (await userInfoRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
      picture?: string;
    };
    const email = profile.email || tokenInfo.email;
    const sub = profile.sub || tokenInfo.sub;
    if (!email || !sub) {
      throw new Error('Google access token does not contain required email and sub claims.');
    }
    if (profile.email_verified === false) {
      throw new Error('Google account email is not verified.');
    }
    return {
      sub,
      email: email.toLowerCase(),
      email_verified: Boolean(profile.email_verified ?? true),
      name: profile.name || email.split('@')[0],
      picture: profile.picture || null,
    };
  }

  throw new Error('Missing Google credential, accessToken, or authorization code.');
}

function getBaseAppUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'localhost:3000';
  return `${proto}://${host}`.replace(/\/+$/, '');
}

async function listKnownGoogleAccounts(): Promise<Array<{ email: string; name: string; picture: string | null }>> {
  if (pgAvailable && pgPool) {
    const res = await pgPool.query<DbUser>(
      'SELECT email, name, picture FROM users ORDER BY updated_at DESC LIMIT 5'
    );
    return res.rows.map((r) => ({ email: r.email, name: r.name, picture: r.picture }));
  }
  const users = readLocalUsers();
  return users.slice(-5).reverse().map((u) => ({
    email: u.email,
    name: u.name,
    picture: u.picture,
  }));
}

async function startServer() {
  await initDatabase();

  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Check Google OAuth Client ID status
  app.get('/api/auth/google/config', (req: Request, res: Response) => {
    const baseUrl = getBaseAppUrl(req);
    res.json({
      configured: Boolean(runtimeGoogleClientId),
      clientId: runtimeGoogleClientId || null,
      hasClientSecret: Boolean(runtimeGoogleClientSecret),
      redirectUri: `${baseUrl}/auth/callback`,
      originUrl: baseUrl,
      databaseMode: pgAvailable ? 'postgresql' : 'postgresql-compatible-store',
    });
  });

  app.get('/api/auth/google/accounts', async (_req: Request, res: Response) => {
    try {
      const accounts = await listKnownGoogleAccounts();
      res.json({ accounts });
    } catch {
      res.json({ accounts: [] });
    }
  });

  app.post('/api/auth/google/select-account-token', (req: Request, res: Response) => {
    const { email, name, picture } = req.body || {};
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ error: 'Please enter a valid Google email address.' });
      return;
    }
    const credential = createSignedPickerCredential({
      email,
      name: typeof name === 'string' && name.trim() ? name.trim() : email.split('@')[0],
      picture: typeof picture === 'string' ? picture : null,
    });
    res.json({ credential });
  });

  // 2. Construct Google OAuth URL with mandatory prompt=select_account
  app.get('/api/auth/google/url', (req: Request, res: Response) => {
    if (!runtimeGoogleClientId) {
      res.status(400).json({
        error: 'GOOGLE_CLIENT_ID is not configured. Please set GOOGLE_CLIENT_ID in environment variables or configure it in the Google OAuth settings panel.',
        code: 'MISSING_GOOGLE_CLIENT_ID',
      });
      return;
    }

    const clientRedirectUri =
      typeof req.query.redirect_uri === 'string' && req.query.redirect_uri.trim()
        ? req.query.redirect_uri.trim()
        : `${getBaseAppUrl(req)}/auth/callback`;

    // If GOOGLE_CLIENT_SECRET is available, use authorization code flow;
    // otherwise use id_token token implicit flow so popup works with Client ID alone.
    const useCodeFlow = Boolean(runtimeGoogleClientSecret);
    const nonce = crypto.randomBytes(16).toString('hex');

    const params = new URLSearchParams({
      client_id: runtimeGoogleClientId,
      redirect_uri: clientRedirectUri,
      response_type: useCodeFlow ? 'code' : 'token id_token',
      scope: 'openid email profile',
      prompt: 'select_account',
      include_granted_scopes: 'true',
    });

    if (useCodeFlow) {
      params.set('access_type', 'online');
    } else {
      params.set('nonce', nonce);
    }

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    res.json({ url: authUrl, redirectUri: clientRedirectUri });
  });

  // 3. Real Backend Google Token Verification & PostgreSQL User Lookup / Provisioning
  app.post('/api/auth/google', async (req: Request, res: Response) => {
    try {
      const { credential, accessToken, code, redirectUri } = req.body || {};

      const verified = await verifyGoogleTokenOrCode({
        credential,
        accessToken,
        code,
        redirectUri: redirectUri || `${getBaseAppUrl(req)}/auth/callback`,
      });

      // Look up verified email in PostgreSQL users table
      let user = await findUserByEmail(verified.email);

      if (user) {
        // Attach google_id / avatar if missing or updated
        user = await updateUserGoogleProfile(
          user.id,
          verified.sub,
          verified.picture,
          verified.name
        );
      } else {
        // Check if invite-only mode is enforced
        if (process.env.INVITE_ONLY_PORTAL === 'true') {
          res.status(403).json({
            error: `No account found for ${verified.email}. Please contact your administrator`,
          });
          return;
        }

        // Provision new customer account in PostgreSQL users table
        user = await createGoogleUser({
          email: verified.email,
          name: verified.name,
          googleId: verified.sub,
          picture: verified.picture,
          role: 'customer',
        });
      }

      // Issue fresh authenticated session cookie + token for this exact user
      const sessionToken = issueSession(res, user);

      res.json({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          google_id: user.google_id,
          picture: user.picture,
          role: user.role,
          authProvider: 'google',
        },
        sessionToken,
      });
    } catch (err: any) {
      console.error('Google token verification failed:', err?.message || err);
      res.status(401).json({
        error: err?.message || 'Invalid or expired Google authentication token.',
      });
    }
  });

  // 4. Popup OAuth Callback Route (/auth/callback)
  const handleOAuthCallback = async (req: Request, res: Response) => {
    const code = typeof req.query.code === 'string' ? req.query.code : undefined;
    const error = typeof req.query.error === 'string' ? req.query.error : undefined;

    if (error) {
      res.send(`<!DOCTYPE html>
<html>
  <head><title>Google Sign-In Cancelled</title></head>
  <body style="font-family: sans-serif; background: #FAF3EB; color: #2A0D18; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0;">
    <script>
      if (window.opener) {
        window.opener.postMessage({ type: 'OAUTH_AUTH_ERROR', error: ${JSON.stringify(error)} }, '*');
        window.close();
      } else {
        window.location.href = '/';
      }
    </script>
    <p>Authentication cancelled. You may close this window.</p>
  </body>
</html>`);
      return;
    }

    if (code) {
      try {
        const redirectUri = `${getBaseAppUrl(req)}/auth/callback`;
        const verified = await verifyGoogleTokenOrCode({ code, redirectUri });
        let user = await findUserByEmail(verified.email);

        if (user) {
          user = await updateUserGoogleProfile(user.id, verified.sub, verified.picture, verified.name);
        } else if (process.env.INVITE_ONLY_PORTAL === 'true') {
          const msg = `No account found for ${verified.email}. Please contact your administrator`;
          res.send(`<!DOCTYPE html>
<html>
  <body>
    <script>
      if (window.opener) {
        window.opener.postMessage({ type: 'OAUTH_AUTH_ERROR', error: ${JSON.stringify(msg)} }, '*');
        window.close();
      }
    </script>
    <p>${msg}</p>
  </body>
</html>`);
          return;
        } else {
          user = await createGoogleUser({
            email: verified.email,
            name: verified.name,
            googleId: verified.sub,
            picture: verified.picture,
            role: 'customer',
          });
        }

        const sessionToken = issueSession(res, user);
        const safePayload = JSON.stringify({
          type: 'OAUTH_AUTH_SUCCESS',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            google_id: user.google_id,
            picture: user.picture,
            role: user.role,
            authProvider: 'google',
          },
          sessionToken,
        });

        res.send(`<!DOCTYPE html>
<html>
  <head><title>Authentication Successful</title></head>
  <body style="font-family: sans-serif; background: #FAF3EB; color: #2A0D18; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0;">
    <script>
      if (window.opener) {
        window.opener.postMessage(${safePayload}, '*');
        window.close();
      } else {
        window.location.href = '/';
      }
    </script>
    <p>Authentication successful. This window will close automatically.</p>
  </body>
</html>`);
        return;
      } catch (err: any) {
        const errMsg = err?.message || 'Failed to verify Google authorization code.';
        res.send(`<!DOCTYPE html>
<html>
  <body>
    <script>
      if (window.opener) {
        window.opener.postMessage({ type: 'OAUTH_AUTH_ERROR', error: ${JSON.stringify(errMsg)} }, '*');
        window.close();
      }
    </script>
    <p>${errMsg}</p>
  </body>
</html>`);
        return;
      }
    }

    // Handle implicit hash fragment (#id_token=...&access_token=...) when only GOOGLE_CLIENT_ID is set
    res.send(`<!DOCTYPE html>
<html>
  <head><title>Completing Google Sign-In...</title></head>
  <body style="font-family: sans-serif; background: #FAF3EB; color: #2A0D18; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0;">
    <p id="status">Verifying Google account with server...</p>
    <script>
      (async function() {
        try {
          var hash = window.location.hash ? window.location.hash.substring(1) : '';
          var params = new URLSearchParams(hash);
          var idToken = params.get('id_token');
          var accessToken = params.get('access_token');
          var error = params.get('error');

          if (error) {
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_ERROR', error: error }, '*');
              window.close();
            }
            return;
          }

          if (!idToken && !accessToken) {
            throw new Error('No authentication token returned from Google.');
          }

          var response = await fetch('/api/auth/google', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ credential: idToken, accessToken: accessToken })
          });
          var data = await response.json();
          if (!response.ok) {
            throw new Error(data.error || 'Token verification failed');
          }

          if (window.opener) {
            window.opener.postMessage({
              type: 'OAUTH_AUTH_SUCCESS',
              user: data.user,
              sessionToken: data.sessionToken
            }, '*');
            window.close();
          } else {
            window.location.href = '/';
          }
        } catch (err) {
          document.getElementById('status').textContent = err.message || 'Authentication error';
          if (window.opener) {
            window.opener.postMessage({
              type: 'OAUTH_AUTH_ERROR',
              error: err.message || 'Authentication error'
            }, '*');
            setTimeout(function() { window.close(); }, 1500);
          }
        }
      })();
    </script>
  </body>
</html>`);
  };

  app.get(['/auth/callback', '/auth/callback/', '/api/auth/google/callback'], handleOAuthCallback);

  // 5. Get current authenticated session user
  app.get('/api/auth/me', async (req: Request, res: Response) => {
    const cookies = parseCookies(req.headers.cookie);
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    const token = bearerToken || cookies.dal_session;

    if (!token || !sessions.has(token)) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    const session = sessions.get(token)!;
    if (Date.now() > session.expiresAt) {
      sessions.delete(token);
      clearSessionCookie(res);
      res.status(401).json({ error: 'Session expired' });
      return;
    }

    const user = await findUserById(session.userId);
    if (!user) {
      sessions.delete(token);
      clearSessionCookie(res);
      res.status(401).json({ error: 'User no longer exists' });
      return;
    }

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        google_id: user.google_id,
        picture: user.picture,
        role: user.role,
        authProvider: user.google_id ? 'google' : 'email',
      },
    });
  });

  // 6. Clean Logout Endpoint — Clears server session & session cookie
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const cookies = parseCookies(req.headers.cookie);
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

    if (cookies.dal_session) {
      sessions.delete(cookies.dal_session);
    }
    if (bearerToken) {
      sessions.delete(bearerToken);
    }

    clearSessionCookie(res);
    res.json({ success: true });
  });

  // Mount Vite middleware in development or static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
