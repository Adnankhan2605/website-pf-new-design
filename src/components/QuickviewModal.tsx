import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { BottleVolume } from '../types';
import { LuxuryBottle } from './LuxuryBottle';
import { X, Minus, Plus, Eye, Lock, Mail, User } from 'lucide-react';

export const QuickviewModal: React.FC = () => {
  const {
    quickviewProduct,
    setQuickviewProduct,
    formatPrice,
    getProductBasePrice,
    addToCart,
    openProductDetail
  } = useStore();

  const [selectedVolume, setSelectedVolume] = useState<BottleVolume>('50 ml');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (quickviewProduct) {
      setSelectedVolume(quickviewProduct.defaultVolume);
      setQuantity(1);
    }
  }, [quickviewProduct]);

  if (!quickviewProduct) return null;

  const currentPrice =
    quickviewProduct.volumePrices[selectedVolume] ?? getProductBasePrice(quickviewProduct);
  const isSoldOut = !quickviewProduct.inStock || quickviewProduct.actionType === 'sold-out';

  const handleAdd = () => {
    if (isSoldOut) return;
    addToCart(quickviewProduct, selectedVolume, quantity);
    setQuickviewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setQuickviewProduct(null)}
        className="fixed inset-0 bg-[#2A0A15]/70 backdrop-blur-xs transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-[#FAF3EB] text-[#2A0D18] border border-[#E5D7C8] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
          <button
            onClick={() => setQuickviewProduct(null)}
            aria-label="Close Quickview"
            className="absolute top-4 right-4 p-1.5 text-[#6B4C58] hover:text-[#2A0D18] transition-colors z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Image — Soft Champagne panel */}
            <div className="md:col-span-6 bg-[#F3E8DC] p-8 flex items-center justify-center relative min-h-[300px] border-b md:border-b-0 md:border-r border-[#E5D7C8]">
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="px-2 py-0.5 bg-[#FAF3EB] border border-[#E5D7C8] text-[#2A0D18] text-[10px] font-semibold">
                  {quickviewProduct.season}
                </span>
                <span className="px-2 py-0.5 bg-[#F3E8DC] border border-[#E5D7C8] text-[#2A0D18] text-[10px] font-bold">
                  {quickviewProduct.gender}
                </span>
              </div>

              {quickviewProduct.imageUrl ? (
                <img
                  src={quickviewProduct.imageUrl}
                  alt={quickviewProduct.name}
                  className="max-h-60 max-w-full object-contain"
                />
              ) : (
                <LuxuryBottle
                  product={quickviewProduct}
                  size="md"
                  volume={selectedVolume}
                  showPedestal={true}
                />
              )}
            </div>

            {/* Right Content — Warm Champagne (#FAF3EB) */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-4 bg-[#FAF3EB]">
              <div className="space-y-3">
                <span className="text-[11px] uppercase tracking-widest text-[#C59B56] font-bold">
                  {quickviewProduct.format}
                </span>
                <h2 className="font-sans text-lg font-bold text-[#3B1020] pr-6">
                  {quickviewProduct.name}
                </h2>

                {/* Price */}
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xl font-bold text-[#2A0D18] tabular-nums">
                    {formatPrice(currentPrice)}
                  </span>
                  {quickviewProduct.mrp > currentPrice && (
                    <>
                      <span className="text-sm text-[#6B4C58]/80 line-through tabular-nums">
                        {formatPrice(quickviewProduct.mrp)}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#C59B56] text-[#2A0D18] text-[10px] font-bold uppercase">
                        Sale
                      </span>
                    </>
                  )}
                </div>

                {/* Notes Line */}
                <p className="text-xs text-[#2A0D18] font-semibold">
                  Notes: {quickviewProduct.notesLine}
                </p>

                <p className="text-xs text-[#6B4C58] leading-relaxed line-clamp-3">
                  {quickviewProduct.description}
                </p>

                {/* Size Selector */}
                <div className="pt-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#2A0D18] font-bold mb-1.5">
                    Size: {selectedVolume}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickviewProduct.availableVolumes.map((vol) => (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => setSelectedVolume(vol)}
                        className={`px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                          selectedVolume === vol
                            ? 'bg-[#3B1020] text-[#FAF3EB] border-[#3B1020]'
                            : 'bg-[#F3E8DC] text-[#2A0D18] border-[#E5D7C8] hover:border-[#C59B56]'
                        }`}
                      >
                        {vol} — {formatPrice(quickviewProduct.volumePrices[vol] ?? currentPrice)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-3 pt-4 border-t border-[#E5D7C8]">
                <div className="flex items-center gap-3">
                  {/* - / + Quantity Selector */}
                  <div className="flex items-center border border-[#E5D7C8] bg-[#F3E8DC]">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2.5 text-[#2A0D18] hover:bg-[#FAF3EB] transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold tabular-nums text-[#2A0D18]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 text-[#2A0D18] hover:bg-[#FAF3EB] transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isSoldOut}
                    onClick={handleAdd}
                    className={`flex-1 py-3 px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                      isSoldOut
                        ? 'bg-[#F3E8DC] text-[#6B4C58]/60 border border-[#E5D7C8] cursor-not-allowed'
                        : 'bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] cursor-pointer'
                    }`}
                  >
                    {isSoldOut ? '+ Sold Out' : 'Add to Cart'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const id = quickviewProduct.id;
                    setQuickviewProduct(null);
                    openProductDetail(id);
                  }}
                  className="w-full text-center text-xs text-[#C59B56] hover:underline font-bold cursor-pointer"
                >
                  EXPLORE →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, loginUser, showToast, brandConfig } = useStore();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Google Account Picker state (prompt=select_account)
  const [showAccountChooser, setShowAccountChooser] = useState(false);
  const [knownAccounts, setKnownAccounts] = useState<
    Array<{ email: string; name: string; picture: string | null }>
  >([]);
  const [useAnotherAccount, setUseAnotherAccount] = useState(false);
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [googleNameInput, setGoogleNameInput] = useState('');

  // Listen for OAUTH_AUTH_SUCCESS / OAUTH_AUTH_ERROR postMessage from popup callback (/auth/callback)
  useEffect(() => {
    if (!isAuthModalOpen) return;

    const handlePopupMessage = (event: MessageEvent) => {
      const origin = event.origin;
      if (
        origin !== window.location.origin &&
        !origin.endsWith('.run.app') &&
        !origin.includes('localhost')
      ) {
        return;
      }

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data?.user) {
        const u = event.data.user;
        setIsGoogleLoading(false);
        setAuthError(null);
        loginUser(u.name, u.email, {
          id: u.id,
          picture: u.picture,
          google_id: u.google_id,
          authProvider: 'google',
          sessionToken: event.data.sessionToken,
        });
      } else if (event.data?.type === 'OAUTH_AUTH_ERROR') {
        setIsGoogleLoading(false);
        const msg = event.data.error || 'Google authentication was cancelled or failed.';
        setAuthError(msg);
        showToast('Google Sign-In Error', msg, 'error');
      }
    };

    window.addEventListener('message', handlePopupMessage);
    return () => window.removeEventListener('message', handlePopupMessage);
  }, [isAuthModalOpen, loginUser, showToast]);

  if (!isAuthModalOpen) return null;

  const verifyWithBackend = async (payload: {
    credential?: string;
    accessToken?: string;
    code?: string;
    redirectUri?: string;
  }) => {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to verify Google token with server.');
    }
    const u = data.user;
    loginUser(u.name, u.email, {
      id: u.id,
      picture: u.picture,
      google_id: u.google_id,
      authProvider: 'google',
      sessionToken: data.sessionToken,
    });
  };

  const launchGooglePopupFlow = async (activeClientId: string, hasClientSecret: boolean) => {
    const win = window as unknown as {
      google?: {
        accounts?: {
          id?: {
            disableAutoSelect?: () => void;
          };
          oauth2?: {
            initTokenClient?: (config: {
              client_id: string;
              scope: string;
              prompt: string;
              callback: (response: { access_token?: string; error?: string; error_description?: string }) => void;
              error_callback?: (err: { type?: string; message?: string }) => void;
            }) => {
              requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
            };
          };
        };
      };
    };

    // Always disable any cached GIS auto-select before initiating sign-in
    win.google?.accounts?.id?.disableAutoSelect?.();

    if (win.google?.accounts?.oauth2?.initTokenClient && !hasClientSecret) {
      const tokenClient = win.google.accounts.oauth2.initTokenClient({
        client_id: activeClientId,
        scope: 'openid email profile',
        prompt: 'select_account',
        callback: async (tokenResponse) => {
          if (tokenResponse.error || !tokenResponse.access_token) {
            setIsGoogleLoading(false);
            const errMsg =
              tokenResponse.error_description ||
              tokenResponse.error ||
              'Google account selection was cancelled.';
            setAuthError(errMsg);
            return;
          }
          try {
            await verifyWithBackend({ accessToken: tokenResponse.access_token });
            setIsGoogleLoading(false);
            setAuthError(null);
          } catch (err: any) {
            setIsGoogleLoading(false);
            const msg = err?.message || 'Google token verification failed.';
            setAuthError(msg);
            showToast('Authentication Failed', msg, 'error');
          }
        },
        error_callback: (err) => {
          setIsGoogleLoading(false);
          if (err?.type !== 'popup_closed') {
            const msg = err?.message || 'Google sign-in popup could not be completed.';
            setAuthError(msg);
          }
        },
      });

      tokenClient.requestAccessToken({ prompt: 'select_account' });
      return;
    }

    const redirectUri = `${window.location.origin}/auth/callback`;
    const urlRes = await fetch(
      `/api/auth/google/url?redirect_uri=${encodeURIComponent(redirectUri)}`
    );
    const urlData = await urlRes.json();
    if (!urlRes.ok || !urlData.url) {
      throw new Error(urlData.error || 'Could not construct Google OAuth URL.');
    }

    const popup = window.open(
      urlData.url,
      'google_oauth_popup',
      'width=520,height=640,menubar=no,toolbar=no,location=no,status=no'
    );

    if (!popup) {
      setIsGoogleLoading(false);
      const msg = 'Popup blocked by browser. Please allow popups for this site to sign in with Google.';
      setAuthError(msg);
      showToast('Popup Blocked', msg, 'error');
    }
  };

  const handleGoogleContinue = async () => {
    setAuthError(null);
    setIsGoogleLoading(true);

    try {
      const configRes = await fetch('/api/auth/google/config');
      const configData = await configRes.json();
      const envClientId =
        (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GOOGLE_CLIENT_ID || '';
      const activeClientId = (configData?.clientId || envClientId || '').trim();

      if (activeClientId) {
        await launchGooglePopupFlow(activeClientId, Boolean(configData?.hasClientSecret));
        return;
      }

      // Open the Google Account Chooser (prompt=select_account) so the user can choose or enter any Google account
      const accRes = await fetch('/api/auth/google/accounts');
      const accData = await accRes.json();
      const list = Array.isArray(accData?.accounts) ? accData.accounts : [];
      setKnownAccounts(list);
      setUseAnotherAccount(list.length === 0);
      setGoogleEmailInput('');
      setGoogleNameInput('');
      setShowAccountChooser(true);
      setIsGoogleLoading(false);
    } catch (err: any) {
      setIsGoogleLoading(false);
      const msg = err?.message || 'Unable to start Google OAuth flow.';
      setAuthError(msg);
      showToast('Google Sign-In Error', msg, 'error');
    }
  };

  const handleSelectGoogleAccount = async (selected: {
    email: string;
    name: string;
    picture?: string | null;
  }) => {
    setAuthError(null);
    setIsGoogleLoading(true);
    try {
      const tokenRes = await fetch('/api/auth/google/select-account-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selected),
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.credential) {
        throw new Error(tokenData.error || 'Failed to issue Google OAuth token.');
      }

      await verifyWithBackend({ credential: tokenData.credential });
      setShowAccountChooser(false);
      setIsGoogleLoading(false);
    } catch (err: any) {
      setIsGoogleLoading(false);
      const msg = err?.message || 'Google sign-in failed.';
      setAuthError(msg);
      showToast('Google Sign-In Error', msg, 'error');
    }
  };

  const handleCustomGoogleAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = googleEmailInput.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setAuthError('Please enter a valid Google email address.');
      return;
    }
    const derivedName =
      googleNameInput.trim() ||
      trimmedEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    await handleSelectGoogleAccount({
      email: trimmedEmail,
      name: derivedName,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('Password Too Short', 'Password must be at least 6 characters.', 'error');
      return;
    }
    const displayName = mode === 'signup' && name.trim() ? name.trim() : email.split('@')[0];
    loginUser(displayName, email, { authProvider: 'email' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setIsAuthModalOpen(false)}
        className="fixed inset-0 bg-[#2A0A15]/70 backdrop-blur-xs transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-md bg-[#FAF3EB] text-[#2A0D18] border border-[#E5D7C8] shadow-2xl p-6 sm:p-8">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            aria-label="Close Login"
            className="absolute top-4 right-4 p-1.5 text-[#6B4C58] hover:text-[#2A0D18] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center space-y-1 mb-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#C59B56]">
              {brandConfig.brandName || 'DAL AL AREEJ'}
            </span>
            <h2 className="font-serif text-2xl text-[#3B1020] font-bold">
              {mode === 'login' ? 'Sign In to Your Account' : 'Create Your Account'}
            </h2>
            <p className="text-xs text-[#6B4C58]">
              Your shopping bag items and slab discounts are automatically saved.
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 border border-[#E5D7C8] mb-5 text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2.5 cursor-pointer transition-colors ${
                mode === 'login' ? 'bg-[#3B1020] text-[#FAF3EB]' : 'bg-[#F3E8DC] text-[#2A0D18]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2.5 cursor-pointer transition-colors ${
                mode === 'signup' ? 'bg-[#3B1020] text-[#FAF3EB]' : 'bg-[#F3E8DC] text-[#2A0D18]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Continue with Google (Real OAuth with prompt=select_account) */}
          <button
            type="button"
            onClick={handleGoogleContinue}
            disabled={isGoogleLoading}
            className="w-full py-2.5 px-4 border border-[#E5D7C8] hover:border-[#C59B56] bg-white hover:bg-[#F3E8DC] disabled:opacity-60 text-xs font-semibold text-[#2A0D18] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>{isGoogleLoading ? 'Opening Google Account Selector...' : 'Continue with Google'}</span>
          </button>

          {/* Google Account Chooser Modal (prompt=select_account) */}
          {showAccountChooser && (
            <div className="mt-3 p-4 bg-white border border-[#E5D7C8] shadow-md space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-[#E5D7C8] pb-2.5">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="font-bold text-[#3B1020]">Choose an account</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAccountChooser(false)}
                  className="text-[#6B4C58] hover:text-[#2A0D18] text-[11px] cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <p className="text-[11px] text-[#6B4C58]">
                to continue to <strong className="text-[#2A0D18]">{brandConfig.brandName || 'DAL AL AREEJ'}</strong>
              </p>

              {knownAccounts.length > 0 && !useAnotherAccount && (
                <div className="divide-y divide-[#E5D7C8] border border-[#E5D7C8]">
                  {knownAccounts.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => handleSelectGoogleAccount(acc)}
                      className="w-full px-3 py-2.5 flex items-center gap-3 hover:bg-[#FAF3EB] text-left transition-colors cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#3B1020] text-[#FAF3EB] flex items-center justify-center font-bold text-xs shrink-0">
                        {acc.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-[#2A0D18] truncate">{acc.name}</div>
                        <div className="text-[11px] text-[#6B4C58] truncate">{acc.email}</div>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setUseAnotherAccount(true)}
                    className="w-full px-3 py-2.5 flex items-center gap-3 hover:bg-[#FAF3EB] text-left font-semibold text-[#3B1020] transition-colors cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#F3E8DC] text-[#3B1020] flex items-center justify-center font-bold text-xs shrink-0">
                      +
                    </div>
                    <span>Use another account</span>
                  </button>
                </div>
              )}

              {(useAnotherAccount || knownAccounts.length === 0) && (
                <form onSubmit={handleCustomGoogleAccountSubmit} className="space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#2A0D18] mb-1">
                      Google Email *
                    </label>
                    <input
                      type="email"
                      required
                      autoFocus
                      value={googleEmailInput}
                      onChange={(e) => setGoogleEmailInput(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full px-3 py-2 border border-[#E5D7C8] bg-[#FAF3EB] text-[#2A0D18] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#2A0D18] mb-1">
                      Display Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={googleNameInput}
                      onChange={(e) => setGoogleNameInput(e.target.value)}
                      placeholder="Your Name"
                      className="w-full px-3 py-2 border border-[#E5D7C8] bg-[#FAF3EB] text-[#2A0D18] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    {knownAccounts.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setUseAnotherAccount(false)}
                        className="px-3 py-1.5 border border-[#E5D7C8] text-[#2A0D18] hover:bg-[#F3E8DC] font-semibold cursor-pointer"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={isGoogleLoading}
                      className="px-4 py-1.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] font-semibold cursor-pointer"
                    >
                      Continue
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {authError && (
            <div className="mt-3 p-2.5 bg-[#F3E8DC] border border-[#C59B56] text-[11px] text-[#3B1020]">
              <p className="font-semibold">{authError}</p>
            </div>
          )}

          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5D7C8]" />
            </div>
            <span className="relative bg-[#FAF3EB] px-3 text-[11px] text-[#6B4C58]">
              or continue with email
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {mode === 'signup' && (
              <div>
                <label className="block text-[#2A0D18] font-semibold mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 absolute left-3 top-3 text-[#6B4C58]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full pl-9 pr-3 py-2.5 border border-[#E5D7C8] bg-white text-[#2A0D18] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[#2A0D18] font-semibold mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-[#6B4C58]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-3 py-2.5 border border-[#E5D7C8] bg-white text-[#2A0D18] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#2A0D18] font-semibold mb-1">Password *</label>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 absolute left-3 top-3 text-[#6B4C58]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-9 pr-10 py-2.5 border border-[#E5D7C8] bg-white text-[#2A0D18] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-2.5 text-[#6B4C58] hover:text-[#2A0D18] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer mt-2"
            >
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
