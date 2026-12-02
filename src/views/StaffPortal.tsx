import React, { useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Product,
  OrderStatus,
  ScentFamily,
  Concentration,
  Gender,
  ProductFormat,
  LongevityLevel,
  ProjectionLevel,
  BrandConfig
} from '../types';
import { LuxuryBottle } from '../components/LuxuryBottle';
import {
  Lock,
  Unlock,
  ShieldAlert,
  Layers,
  Package,
  DollarSign,
  Plus,
  Trash2,
  Edit2,
  RotateCcw,
  Save,
  X,
  Boxes,
  ArrowLeft,
  KeyRound,
  LogOut,
  UploadCloud,
  CheckCircle2,
  Palette,
  Image as ImageIcon,
  Sparkles,
  Megaphone
} from 'lucide-react';

const AUTHORIZED_PINS = ['1947', '1885'];
const SESSION_STORAGE_KEY = 'em5_staff_authenticated';

interface StaffPortalProps {
  onExit?: () => void;
}

export const StaffPortal: React.FC<StaffPortalProps> = ({ onExit }) => {
  const {
    products,
    orders,
    formatPrice,
    getProductBasePrice,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    resetDefaultProducts,
    brandConfig,
    updateBrandConfig,
    resetBrandConfig,
    showToast
  } = useStore();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  // Management State
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'inventory' | 'branding'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Branding Form State
  const [brandDraft, setBrandDraft] = useState<BrandConfig>(brandConfig);
  const [newAnnouncementText, setNewAnnouncementText] = useState('');
  const logoFileInputRef = useRef<HTMLInputElement>(null);
  const [isLogoDragging, setIsLogoDragging] = useState(false);

  const processLogoFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      showToast('Unsupported Format', 'Please upload a PNG, SVG, JPG, or WebP logo file.', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('File Too Large', 'Please select a logo image smaller than 5MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setBrandDraft((prev) => ({
        ...prev,
        logoUrl: base64,
        logoDisplayMode: prev.logoDisplayMode === 'text-only' ? 'logo-and-text' : prev.logoDisplayMode
      }));
      showToast('Logo Attached', 'Custom brand logo uploaded. Click "Save Branding Changes" to publish.', 'success');
    };
    reader.readAsDataURL(file);
  };

  const applyPresetSvgLogo = (preset: 'crest' | 'monogram' | 'diamond') => {
    const monogram = (brandDraft.shortMonogram || 'EM5').slice(0, 4).toUpperCase();
    const accent = brandDraft.primaryAccentColor || '#C59B4E';
    let svg = '';
    if (preset === 'crest') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="54" fill="#111111" stroke="${accent}" stroke-width="4"/><circle cx="60" cy="60" r="46" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 3"/><text x="60" y="68" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="26" font-weight="bold" letter-spacing="3">${monogram}</text></svg>`;
    } else if (preset === 'monogram') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><rect x="6" y="6" width="108" height="108" rx="8" fill="#111111" stroke="${accent}" stroke-width="4"/><rect x="14" y="14" width="92" height="92" rx="4" stroke="${accent}" stroke-width="1"/><text x="60" y="69" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="26" font-weight="800" letter-spacing="4">${monogram}</text></svg>`;
    } else {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><polygon points="60,6 114,60 60,114 6,60" fill="#111111" stroke="${accent}" stroke-width="4"/><text x="60" y="68" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="24" font-weight="bold" letter-spacing="2">${monogram}</text></svg>`;
    }
    const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    setBrandDraft((prev) => ({
      ...prev,
      logoUrl: dataUrl,
      logoDisplayMode: prev.logoDisplayMode === 'text-only' ? 'logo-and-text' : prev.logoDisplayMode
    }));
  };

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    updateBrandConfig(brandDraft);
  };

  const handleResetBranding = () => {
    resetBrandConfig();
    setTimeout(() => {
      try {
        const saved = localStorage.getItem('em5_v2_brand_config');
        if (saved) setBrandDraft(JSON.parse(saved));
      } catch {
        // ignore
      }
    }, 50);
  };

  // New product form model
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    frenchSubtitle: '30%+ High-Oil Extrait Signature',
    inspiredBy: 'House of EM5 Original Creation',
    format: 'Perfume Spray',
    concentration: 'Extrait de Parfum',
    scentFamily: 'Woody',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All Seasons',
    description: '',
    inspiration: '',
    perfumerNotes: '',
    mrp: 1499,
    availableVolumes: ['50 ml', '100 ml'],
    volumePrices: { '50 ml': 599, '100 ml': 999 },
    defaultVolume: '50 ml',
    notesLine: 'Citrus Woody Oud Spicy',
    noteTags: ['Citrus', 'Woody', 'Oud', 'Spicy'],
    notes: {
      top: ['Calabrian Bergamot', 'Black Pepper'],
      heart: ['Smoked Oud', 'Lavender'],
      base: ['Sandalwood', 'Warm Amber']
    },
    rating: 4.9,
    reviewsCount: 1,
    inStock: true,
    stockCount: 40,
    visualStyle: {
      liquidColor: '#C59B4E',
      bottleTint: 'rgba(197, 155, 78, 0.25)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    imageUrl: '',
    reviews: []
  });

  // Image Upload Ref & Drag State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const processImageFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      showToast('Unsupported Format', 'Please upload a JPG, PNG, or WebP photo.', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('File Too Large', 'Please select an image smaller than 5MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setFormData((prev) => ({
        ...prev,
        imageUrl: base64
      }));
      showToast('Photo Attached', 'Bottle & packaging photo attached.', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleRemovePhoto = () => {
    setFormData((prev) => ({
      ...prev,
      imageUrl: ''
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    showToast('Photo Removed', 'Image removed from creation.', 'info');
  };

  const handlePinSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pinInput) {
      setPinError('Please enter the 4-digit staff passcode.');
      return;
    }

    setIsVerifying(true);
    setPinError('');

    setTimeout(() => {
      if (AUTHORIZED_PINS.includes(pinInput.trim())) {
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
        } catch {
          // ignore
        }
        setIsAuthenticated(true);
        setPinInput('');
        setPinError('');
        showToast('Staff Authenticated', 'Access granted to House of EM5 Management Console.', 'success');
      } else {
        setPinError('Access Denied: Invalid security passcode.');
        setPinInput('');
        showToast('Access Denied', 'Invalid staff credentials entered.', 'error');
      }
      setIsVerifying(false);
    }, 350);
  };

  const handleKeyPress = (num: string) => {
    if (pinInput.length < 4) {
      const nextPin = pinInput + num;
      setPinInput(nextPin);
      setPinError('');
      if (nextPin.length === 4) {
        setTimeout(() => {
          if (AUTHORIZED_PINS.includes(nextPin)) {
            try {
              sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
            } catch {
              // ignore
            }
            setIsAuthenticated(true);
            setPinInput('');
            setPinError('');
            showToast('Staff Authenticated', 'Access granted to House of EM5 Management Console.', 'success');
          } else {
            setPinError('Access Denied: Invalid security passcode.');
            setPinInput('');
            showToast('Access Denied', 'Invalid staff credentials entered.', 'error');
          }
        }, 180);
      }
    }
  };

  const handleClearPin = () => {
    setPinInput('');
    setPinError('');
  };

  const handleSignOut = () => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
    setPinInput('');
    setPinError('');
    showToast('Terminal Locked', 'Staff session closed securely.', 'info');
  };

  const handleReturnToStore = () => {
    if (onExit) {
      onExit();
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  // Analytics Metrics
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalUnitsSold = orders.reduce((acc, o) => acc + o.items.reduce((s, i) => s + i.quantity, 0), 0);
  const totalStockInBoutique = products.reduce((acc, p) => acc + p.stockCount, 0);
  const lowStockProducts = products.filter((p) => p.stockCount < 25);

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...formData
      } as Product);
      setEditingProduct(null);
    } else if (isAddingNew) {
      const newId =
        'em5-' + (formData.name?.toLowerCase().replace(/[^a-z0-9]/g, '-') || `perfume-${Date.now()}`);
      addProduct({
        ...formData,
        id: newId,
        reviews: []
      } as Product);
      setIsAddingNew(false);
    }
  };

  const startEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      ...p,
      imageUrl: p.imageUrl || ''
    });
    setIsAddingNew(false);
  };

  const startAddNew = () => {
    setIsAddingNew(true);
    setEditingProduct(null);
    setFormData({
      name: '',
      frenchSubtitle: '30%+ High-Oil Extrait Signature',
      inspiredBy: 'House of EM5 Original Creation',
      format: 'Perfume Spray',
      concentration: 'Extrait de Parfum',
      scentFamily: 'Woody',
      gender: 'Unisex',
      longevity: '8-12 Hours',
      projection: 'Strong',
      season: 'All Seasons',
      description: 'Compounded at 30%+ oil concentration using IFRA-certified imported oils.',
      inspiration: 'Crafted in small batches at the House of EM5 studio.',
      perfumerNotes: 'Macerated for 60 days for rich projection and all-day Indian weather performance.',
      mrp: 1499,
      availableVolumes: ['50 ml', '100 ml'],
      volumePrices: { '50 ml': 599, '100 ml': 999 },
      defaultVolume: '50 ml',
      notesLine: 'Citrus Woody Oud Spicy',
      noteTags: ['Citrus', 'Woody', 'Oud', 'Spicy'],
      notes: {
        top: ['Calabrian Bergamot', 'Cardamom'],
        heart: ['Smoked Oud', 'Lavender'],
        base: ['Sandalwood', 'Warm Amber']
      },
      rating: 4.9,
      reviewsCount: 1,
      inStock: true,
      stockCount: 45,
      imageUrl: '',
      visualStyle: {
        liquidColor: '#B45309',
        bottleTint: 'rgba(180, 83, 9, 0.25)',
        accentColor: '#C59B4E',
        capStyle: 'matte-black',
        themeMode: 'dark'
      },
      reviews: []
    });
  };

  // VIEW A: PIN LOGIN ACCESS GATE
  if (!isAuthenticated) {
    return (
      <div className="min-h-[85vh] bg-[#111111] text-white flex items-center justify-center px-4 py-16 relative overflow-hidden">
        <div className="w-full max-w-md relative z-10">
          <div className="mb-6">
            <button
              onClick={handleReturnToStore}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-[#E6C674] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to House of EM5 Storefront</span>
            </button>
          </div>

          <div className="bg-[#18181B] border border-[#C59B4E]/35 p-8 sm:p-10 shadow-2xl">
            <div className="text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#111111] border border-[#C59B4E]/60 flex items-center justify-center">
                <Lock className="w-6 h-6 text-[#C59B4E]" />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#C59B4E] font-medium block">
                  HOUSE OF EM5 · STUDIO TERMINAL
                </span>
                <h1 className="font-serif text-2xl sm:text-3xl font-light text-white mt-1">
                  Staff Access Gate
                </h1>
                <p className="text-xs text-zinc-400 font-light mt-1">
                  Enter your 4-digit security PIN to manage inventory and orders.
                </p>
              </div>
            </div>

            {/* PIN Dots Display */}
            <div className="mt-8 flex justify-center gap-3">
              {[0, 1, 2, 3].map((index) => {
                const isFilled = pinInput.length > index;
                return (
                  <div
                    key={index}
                    className={`w-11 h-13 rounded border transition-all duration-300 flex items-center justify-center ${
                      isFilled
                        ? 'border-[#C59B4E] bg-[#C59B4E]/15 shadow-sm'
                        : 'border-zinc-700 bg-[#111111]'
                    }`}
                  >
                    {isFilled ? (
                      <span className="w-3 h-3 rounded-full bg-[#E6C674]" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    )}
                  </div>
                );
              })}
            </div>

            {pinError && (
              <div className="mt-4 p-2.5 bg-red-950/40 border border-red-800/60 rounded text-center text-xs text-red-300 flex items-center justify-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span>{pinError}</span>
              </div>
            )}

            {/* Numeric Keypad */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 max-w-xs mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleKeyPress(digit)}
                  className="h-12 bg-[#111111] hover:bg-zinc-800 border border-zinc-800 hover:border-[#C59B4E]/50 rounded text-base font-serif text-zinc-200 hover:text-white transition-all cursor-pointer font-medium"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleClearPin}
                className="h-12 bg-[#111111] hover:bg-zinc-800 border border-zinc-800 text-[11px] uppercase tracking-wider text-zinc-400 hover:text-zinc-200 transition-all rounded cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => handleKeyPress('0')}
                className="h-12 bg-[#111111] hover:bg-zinc-800 border border-zinc-800 rounded text-base font-serif text-zinc-200 hover:text-white transition-all cursor-pointer font-medium"
              >
                0
              </button>
              <button
                type="button"
                disabled={pinInput.length === 0 || isVerifying}
                onClick={() => handlePinSubmit()}
                className="h-12 bg-[#C59B4E] hover:bg-[#E6C674] disabled:opacity-30 disabled:cursor-not-allowed border border-[#C59B4E] rounded text-xs uppercase tracking-wider font-semibold text-[#111111] transition-all flex items-center justify-center cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePinSubmit} className="mt-6 pt-5 border-t border-zinc-800">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <KeyRound className="w-3.5 h-3.5 absolute left-3 top-3 text-zinc-500" />
                  <input
                    type="password"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      setPinError('');
                    }}
                    placeholder="Or type PIN on keyboard"
                    className="w-full pl-9 pr-3 py-2 bg-[#111111] border border-zinc-700 focus:border-[#C59B4E] focus:outline-none text-xs text-white placeholder-zinc-500 font-mono tracking-widest text-center"
                  />
                </div>
                <button
                  type="submit"
                  disabled={pinInput.length === 0}
                  className="px-4 py-2 bg-[#C59B4E] hover:bg-[#E6C674] text-[#111111] text-xs uppercase tracking-wider font-semibold transition-all disabled:opacity-40 cursor-pointer"
                >
                  Verify
                </button>
              </div>
            </form>

            <div className="mt-5 text-center">
              <span className="text-[11px] text-zinc-500 font-light">
                Authorized Passcode: <strong className="text-[#E6C674] font-mono">1947</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VIEW B: AUTHENTICATED MANAGEMENT DASHBOARD
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Staff Navigation Header */}
      <div className="bg-[#111111] text-white p-6 sm:p-8 border border-[#C59B4E]/30 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          {brandConfig.logoUrl && (
            <img
              src={brandConfig.logoUrl}
              alt={brandConfig.brandName}
              className="h-12 w-auto object-contain bg-white/10 p-1.5 rounded border border-[#C59B4E]/40"
            />
          )}
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#C59B4E] font-medium flex items-center gap-2">
              <span>{brandConfig.brandName || 'HOUSE OF EM5'}</span>
              <span aria-hidden="true">·</span>
              <span>Studio Inventory &amp; Branding Console</span>
            </div>
            <h1 className="font-serif text-3xl text-white mt-1">
              Catalog, Branding &amp; Fulfillment Portal
            </h1>
            <p className="text-xs text-zinc-300 font-light mt-0.5">
              Customize logo &amp; brand name, manage perfume sprays, stock counts, and customer orders.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleReturnToStore}
            className="px-3.5 py-2 border border-zinc-700 hover:border-zinc-400 text-zinc-300 hover:text-white text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Store</span>
          </button>

          <button
            onClick={() => {
              setBrandDraft(brandConfig);
              setActiveTab('branding');
            }}
            className="px-3.5 py-2 border border-[#C59B4E]/60 hover:border-[#E6C674] text-[#E6C674] text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Branding &amp; Logo</span>
          </button>

          <button
            onClick={resetDefaultProducts}
            className="px-3.5 py-2 border border-zinc-700 hover:border-[#C59B4E] text-zinc-300 hover:text-[#E6C674] text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Catalog</span>
          </button>

          <button
            onClick={startAddNew}
            className="px-4 py-2 bg-[#C59B4E] hover:bg-[#E6C674] text-[#111111] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>

          <button
            onClick={handleSignOut}
            className="px-3 py-2 bg-red-950/60 hover:bg-red-900/80 border border-red-800 text-red-200 text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span className="uppercase tracking-wider">Total Revenue</span>
            <DollarSign className="w-4 h-4 text-[#C59B4E]" />
          </div>
          <p className="font-serif text-2xl font-semibold text-zinc-900 mt-2 tabular-nums">
            {formatPrice(totalRevenue)}
          </p>
        </div>

        <div className="bg-white p-5 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span className="uppercase tracking-wider">Customer Orders</span>
            <Package className="w-4 h-4 text-[#C59B4E]" />
          </div>
          <p className="font-serif text-2xl font-semibold text-zinc-900 mt-2 tabular-nums">
            {orders.length} Orders
          </p>
          <span className="text-[10px] text-zinc-500 mt-1 block">{totalUnitsSold} units dispatched</span>
        </div>

        <div className="bg-white p-5 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span className="uppercase tracking-wider">Active SKUs</span>
            <Layers className="w-4 h-4 text-[#C59B4E]" />
          </div>
          <p className="font-serif text-2xl font-semibold text-zinc-900 mt-2 tabular-nums">
            {products.length} Creations
          </p>
        </div>

        <div className="bg-white p-5 border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span className="uppercase tracking-wider">Studio Inventory</span>
            <Boxes className="w-4 h-4 text-[#C59B4E]" />
          </div>
          <p className="font-serif text-2xl font-semibold text-zinc-900 mt-2 tabular-nums">
            {totalStockInBoutique} Units
          </p>
          <span className="text-[10px] text-zinc-500 mt-1 block">
            {lowStockProducts.length} low-stock items
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-zinc-200 text-xs uppercase tracking-wider mb-6">
        <button
          onClick={() => setActiveTab('products')}
          className={`py-3 px-6 font-semibold transition-colors border-b-2 -mb-px cursor-pointer ${
            activeTab === 'products'
              ? 'border-[#C59B4E] text-zinc-900 bg-white'
              : 'border-transparent text-zinc-500 hover:text-zinc-800'
          }`}
        >
          Product Catalog ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-3 px-6 font-semibold transition-colors border-b-2 -mb-px cursor-pointer ${
            activeTab === 'orders'
              ? 'border-[#C59B4E] text-zinc-900 bg-white'
              : 'border-transparent text-zinc-500 hover:text-zinc-800'
          }`}
        >
          Orders &amp; Dispatch ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`py-3 px-6 font-semibold transition-colors border-b-2 -mb-px cursor-pointer ${
            activeTab === 'inventory'
              ? 'border-[#C59B4E] text-zinc-900 bg-white'
              : 'border-transparent text-zinc-500 hover:text-zinc-800'
          }`}
        >
          Quick Stock Control
        </button>
        <button
          onClick={() => {
            setBrandDraft(brandConfig);
            setActiveTab('branding');
          }}
          className={`py-3 px-6 font-semibold transition-colors border-b-2 -mb-px cursor-pointer flex items-center gap-2 ${
            activeTab === 'branding'
              ? 'border-[#C59B4E] text-zinc-900 bg-white'
              : 'border-transparent text-zinc-500 hover:text-zinc-800'
          }`}
        >
          <Palette className="w-3.5 h-3.5 text-[#C59B4E]" />
          <span>Branding &amp; Logo</span>
        </button>
      </div>

      {/* EDIT / CREATE PRODUCT MODAL */}
      {(editingProduct || isAddingNew) && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            onClick={() => {
              setEditingProduct(null);
              setIsAddingNew(false);
            }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-white border border-[#C59B4E] shadow-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3 mb-6">
                <h3 className="font-serif text-xl text-zinc-900">
                  {editingProduct ? `Edit ${editingProduct.name}` : 'Add New House of EM5 Creation'}
                </h3>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setIsAddingNew(false);
                  }}
                  className="text-zinc-400 hover:text-zinc-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-2 border border-zinc-300"
                      placeholder="e.g. Aghori"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Inspired By / Subtitle</label>
                    <input
                      type="text"
                      value={formData.inspiredBy || formData.frenchSubtitle || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          inspiredBy: e.target.value,
                          frenchSubtitle: e.target.value
                        })
                      }
                      className="w-full p-2 border border-zinc-300"
                      placeholder="e.g. House of EM5 Original Creation"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Format</label>
                    <select
                      value={formData.format}
                      onChange={(e) => setFormData({ ...formData, format: e.target.value as ProductFormat })}
                      className="w-full p-2 border border-zinc-300"
                    >
                      <option value="Perfume Spray">Perfume Spray</option>
                      <option value="Solid Perfume">Solid Perfume</option>
                      <option value="Elixir Series">Elixir Series</option>
                      <option value="Discovery Set">Discovery Set</option>
                      <option value="DriveTherapy">DriveTherapy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Concentration</label>
                    <select
                      value={formData.concentration}
                      onChange={(e) => setFormData({ ...formData, concentration: e.target.value as Concentration })}
                      className="w-full p-2 border border-zinc-300"
                    >
                      <option value="Extrait de Parfum">Extrait de Parfum</option>
                      <option value="Eau de Parfum">Eau de Parfum</option>
                      <option value="Alcohol-Free Balm">Alcohol-Free Balm</option>
                      <option value="Concentrated Oil">Concentrated Oil</option>
                      <option value="Discovery Kit">Discovery Kit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Scent Family</label>
                    <select
                      value={formData.scentFamily}
                      onChange={(e) => setFormData({ ...formData, scentFamily: e.target.value as ScentFamily })}
                      className="w-full p-2 border border-zinc-300"
                    >
                      <option value="Smoky">Smoky</option>
                      <option value="Woody">Woody</option>
                      <option value="Fresh">Fresh</option>
                      <option value="Floral">Floral</option>
                      <option value="Oriental">Oriental</option>
                      <option value="Spicy">Spicy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Gender</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                      className="w-full p-2 border border-zinc-300"
                    >
                      <option value="Unisex">Unisex</option>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Longevity</label>
                    <select
                      value={formData.longevity}
                      onChange={(e) => setFormData({ ...formData, longevity: e.target.value as LongevityLevel })}
                      className="w-full p-2 border border-zinc-300"
                    >
                      <option value="6-8 Hours">6-8 Hours</option>
                      <option value="8-12 Hours">8-12 Hours</option>
                      <option value="12+ Hours (Beast Mode)">12+ Hours (Beast Mode)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Projection</label>
                    <select
                      value={formData.projection}
                      onChange={(e) => setFormData({ ...formData, projection: e.target.value as ProjectionLevel })}
                      className="w-full p-2 border border-zinc-300"
                    >
                      <option value="Moderate">Moderate</option>
                      <option value="Strong">Strong</option>
                      <option value="Nuclear">Nuclear</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">MRP (₹)</label>
                    <input
                      type="number"
                      value={formData.mrp || 1499}
                      onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
                      className="w-full p-2 border border-zinc-300 font-mono"
                    />
                  </div>
                </div>

                {/* Volume Prices in INR */}
                <div className="border border-zinc-200 p-3 bg-zinc-50">
                  <span className="block font-medium text-zinc-700 mb-2">Selling Price (INR ₹)</span>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-zinc-500 uppercase">
                        Primary ({formData.defaultVolume || '50 ml'}) Price (₹)
                      </label>
                      <input
                        type="number"
                        value={
                          formData.volumePrices?.[formData.defaultVolume || '50 ml'] ||
                          formData.volumePrices?.['50 ml'] ||
                          499
                        }
                        onChange={(e) => {
                          const defVol = formData.defaultVolume || '50 ml';
                          setFormData({
                            ...formData,
                            volumePrices: {
                              ...formData.volumePrices,
                              [defVol]: Number(e.target.value)
                            }
                          });
                        }}
                        className="w-full p-1.5 border border-zinc-300 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-500 uppercase">100 ml Large Price (₹)</label>
                      <input
                        type="number"
                        value={formData.volumePrices?.['100 ml'] || 899}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            volumePrices: {
                              ...formData.volumePrices,
                              '100 ml': Number(e.target.value)
                            }
                          })
                        }
                        className="w-full p-1.5 border border-zinc-300 font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Stock & Color */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Stock Units</label>
                    <input
                      type="number"
                      value={formData.stockCount || 0}
                      onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                      className="w-full p-2 border border-zinc-300 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-600 mb-1 font-medium">Bottle Accent Color</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={formData.visualStyle?.liquidColor || '#29221F'}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            visualStyle: {
                              ...formData.visualStyle!,
                              liquidColor: e.target.value
                            }
                          })
                        }
                        className="h-9 w-12 cursor-pointer border border-zinc-300"
                      />
                      <span className="text-[11px] font-mono text-zinc-500">
                        {formData.visualStyle?.liquidColor}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Image Upload & Live Preview */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-zinc-700 font-medium text-xs">
                      Product Bottle / Tin Photo
                    </label>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                      JPG, PNG, WebP (Max 5MB)
                    </span>
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/png, image/jpeg, image/jpg, image/webp"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />

                  {formData.imageUrl ? (
                    <div className="p-3 bg-[#111111] border border-[#C59B4E]/50 rounded flex items-center justify-between gap-4 shadow-md">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-16 h-20 bg-[#18181B] border border-[#C59B4E]/40 rounded flex items-center justify-center p-1 shrink-0 overflow-hidden">
                          <img
                            src={formData.imageUrl}
                            alt="Product Preview"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[#E6C674] text-[11px] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B4E]" />
                            <span>Photo Attached</span>
                          </div>
                          <div className="mt-2 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="text-[11px] uppercase tracking-wider text-[#E6C674] hover:underline font-semibold cursor-pointer"
                            >
                              Replace Photo
                            </button>
                            <span className="text-zinc-600 text-[10px]">·</span>
                            <button
                              type="button"
                              onClick={handleRemovePhoto}
                              className="text-[11px] uppercase tracking-wider text-rose-400 hover:text-rose-300 font-semibold cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`p-5 border-2 border-dashed rounded text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-1.5 ${
                        isDragging
                          ? 'border-[#C59B4E] bg-[#C59B4E]/10'
                          : 'border-zinc-300 bg-zinc-50 hover:bg-[#FAF6EC] hover:border-[#C59B4E]/60'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-full bg-[#111111] text-[#C59B4E] flex items-center justify-center">
                        <UploadCloud className="w-4 h-4" />
                      </div>
                      <p className="text-xs font-semibold text-zinc-800">
                        Click to browse or drag &amp; drop product photo
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-zinc-600 mb-1 font-medium">Description</label>
                  <textarea
                    rows={2}
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full p-2 border border-zinc-300"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setIsAddingNew(false);
                    }}
                    className="px-4 py-2 border border-zinc-300 text-zinc-600 hover:bg-zinc-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#111111] text-[#E6C674] hover:bg-zinc-800 font-medium uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Product</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: PRODUCTS LIST */}
      {activeTab === 'products' && (
        <div className="bg-white border border-zinc-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFAFA] border-b border-zinc-200 uppercase tracking-wider text-zinc-500 text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Product</th>
                  <th className="py-3.5 px-4 font-semibold">Format</th>
                  <th className="py-3.5 px-4 font-semibold">Family</th>
                  <th className="py-3.5 px-4 font-semibold">Price</th>
                  <th className="py-3.5 px-4 font-semibold">Stock</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-12 bg-[#111111] rounded border border-zinc-800 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                          {p.imageUrl ? (
                            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain" />
                          ) : (
                            <LuxuryBottle product={p} size="xs" showPedestal={false} />
                          )}
                        </div>
                        <div>
                          <span className="font-serif text-sm font-semibold text-zinc-900 block">
                            {p.name}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-light italic">
                            {p.inspiredBy || p.frenchSubtitle}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-700">{p.format}</td>
                    <td className="py-3.5 px-4 text-zinc-700">{p.scentFamily}</td>
                    <td className="py-3.5 px-4 font-mono font-medium text-zinc-900 tabular-nums">
                      {formatPrice(getProductBasePrice(p))}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">
                      <span className={p.stockCount < 25 ? 'text-amber-700 font-semibold' : 'text-zinc-700'}>
                        {p.stockCount} units
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {p.inStock ? (
                        <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 text-[10px] uppercase font-medium">
                          In Stock
                        </span>
                      ) : (
                        <span className="text-rose-800 bg-rose-50 px-2 py-0.5 text-[10px] uppercase font-medium">
                          Sold Out
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => startEdit(p)}
                          className="p-1.5 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
                          title="Edit product"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Delete product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="bg-white border border-zinc-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFAFA] border-b border-zinc-200 uppercase tracking-wider text-zinc-500 text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Order ID</th>
                  <th className="py-3.5 px-4 font-semibold">Date</th>
                  <th className="py-3.5 px-4 font-semibold">Customer</th>
                  <th className="py-3.5 px-4 font-semibold">Items</th>
                  <th className="py-3.5 px-4 font-semibold">Total</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-semibold text-zinc-900">
                      #{o.id}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-500">{o.date}</td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-zinc-900 block">{o.customer.name}</span>
                      <span className="text-[10px] text-zinc-400">{o.customer.city}, {o.customer.country}</span>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-700">
                      {o.items.map((i) => `${i.product.name} (${i.selectedVolume})`).join(', ')}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-zinc-900 tabular-nums">
                      {formatPrice(o.total)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase font-semibold ${
                          o.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-800'
                            : o.status === 'Shipped'
                            ? 'bg-blue-50 text-blue-800'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                        className="bg-white border border-zinc-300 p-1 text-xs text-zinc-800 focus:outline-none focus:border-[#C59B4E] cursor-pointer"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: INVENTORY CONTROL */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p) => (
              <div key={p.id} className="p-4 bg-white border border-zinc-200 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-semibold text-zinc-900">{p.name}</h4>
                  <p className="text-xs text-zinc-500 font-light">
                    {p.format} · {formatPrice(getProductBasePrice(p))}
                  </p>
                  <p className="text-xs mt-1">
                    Stock remaining: <strong className="font-mono tabular-nums">{p.stockCount} units</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateProduct({ ...p, stockCount: Math.max(0, p.stockCount - 5) })}
                    className="px-2.5 py-1 border border-zinc-300 text-zinc-600 hover:bg-zinc-50 text-xs cursor-pointer"
                  >
                    -5
                  </button>
                  <button
                    onClick={() => updateProduct({ ...p, stockCount: p.stockCount + 20 })}
                    className="px-3 py-1 bg-[#111111] hover:bg-zinc-800 text-[#E6C674] text-xs font-medium cursor-pointer"
                  >
                    +20 Restock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BRANDING & LOGO CUSTOMIZATION */}
      {activeTab === 'branding' && (
        <form onSubmit={handleSaveBranding} className="space-y-8">
          {/* Live Header & Footer Preview Banner */}
          <div className="bg-white border border-zinc-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8F6A24] font-semibold">
                  LIVE STOREFRONT PREVIEW
                </span>
                <h3 className="font-serif text-xl text-zinc-900">
                  Header Logo, Brand Wordmark &amp; Announcement Preview
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetBranding}
                  className="px-3.5 py-2 border border-zinc-300 hover:border-zinc-800 text-zinc-700 text-xs uppercase tracking-wider cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#111111] hover:bg-zinc-800 text-[#E6C674] text-xs uppercase tracking-wider font-semibold cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Branding Changes</span>
                </button>
              </div>
            </div>

            {/* Simulated Storefront Header */}
            <div className="border border-zinc-300 overflow-hidden">
              <div className="bg-[#111111] text-white py-2 px-4 text-center text-[11px] tracking-[0.14em] uppercase font-medium">
                {brandDraft.announcementMessages?.[0] || 'Free Shipping above 999 INR'}
              </div>
              <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-zinc-200">
                <div className="hidden sm:flex items-center gap-4 text-[11px] text-zinc-500">
                  <span>Shop All Perfumes</span>
                  <span>Shop By Gender</span>
                  <span>Collections</span>
                </div>
                <div className="inline-flex items-center gap-2.5 mx-auto">
                  {Boolean(brandDraft.logoUrl) &&
                    (brandDraft.logoDisplayMode === 'logo-only' ||
                      brandDraft.logoDisplayMode === 'logo-and-text') && (
                      <img
                        src={brandDraft.logoUrl}
                        alt={brandDraft.brandName}
                        style={{ height: `${brandDraft.logoHeightPx || 36}px` }}
                        className="w-auto object-contain max-w-[160px]"
                      />
                    )}
                  {(!brandDraft.logoUrl ||
                    brandDraft.logoDisplayMode === 'text-only' ||
                    brandDraft.logoDisplayMode === 'logo-and-text') && (
                    <span className="font-sans text-lg sm:text-xl font-bold tracking-[0.26em] text-[#111111] uppercase">
                      {brandDraft.brandName || 'HOUSE OF EM5'}
                    </span>
                  )}
                </div>
                <div className="hidden sm:flex items-center gap-3 text-[11px] text-zinc-500">
                  <span>Login / Sign Up</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#111111] text-white text-[10px]">0</span>
                </div>
              </div>
              {/* Simulated Editorial Intro */}
              <div className="bg-[#F7F5F2] py-6 px-4 text-center space-y-2">
                <h4 className="font-serif text-2xl text-[#111111]">
                  {brandDraft.tagline || 'A Symphony of Fragrance'}
                </h4>
                <p className="text-xs text-[#666666] max-w-xl mx-auto">
                  {brandDraft.description}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Logo Image Upload, Presets & Display Mode */}
            <div className="lg:col-span-6 bg-white border border-zinc-200 p-6 space-y-6">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="font-serif text-xl text-zinc-900 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#C59B4E]" />
                  <span>Brand Logo &amp; Display Settings</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Upload a custom logo image, paste a logo URL, or generate a luxury emblem.
                </p>
              </div>

              <input
                type="file"
                ref={logoFileInputRef}
                accept="image/png, image/jpeg, image/jpg, image/webp, image/svg+xml"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) processLogoFile(file);
                }}
                className="hidden"
              />

              {brandDraft.logoUrl ? (
                <div className="p-4 bg-[#111111] border border-[#C59B4E]/50 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-20 h-20 bg-white/10 border border-[#C59B4E]/40 rounded flex items-center justify-center p-2 shrink-0 overflow-hidden">
                      <img
                        src={brandDraft.logoUrl}
                        alt="Brand Logo Preview"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[#E6C674] text-xs font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#C59B4E]" />
                        <span>Active Brand Logo</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        Displayed in header, footer, and printable tax invoices.
                      </p>
                      <div className="mt-2.5 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => logoFileInputRef.current?.click()}
                          className="text-[11px] uppercase tracking-wider text-[#E6C674] hover:underline font-semibold cursor-pointer"
                        >
                          Upload New Logo
                        </button>
                        <span className="text-zinc-600">·</span>
                        <button
                          type="button"
                          onClick={() =>
                            setBrandDraft((prev) => ({
                              ...prev,
                              logoUrl: ''
                            }))
                          }
                          className="text-[11px] uppercase tracking-wider text-rose-400 hover:text-rose-300 font-semibold cursor-pointer"
                        >
                          Remove Logo
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsLogoDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsLogoDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsLogoDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) processLogoFile(file);
                  }}
                  onClick={() => logoFileInputRef.current?.click()}
                  className={`p-6 border-2 border-dashed text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                    isLogoDragging
                      ? 'border-[#C59B4E] bg-[#C59B4E]/10'
                      : 'border-zinc-300 bg-zinc-50 hover:bg-[#FAF6EC] hover:border-[#C59B4E]/60'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#111111] text-[#C59B4E] flex items-center justify-center">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-zinc-800">
                    Click to upload custom logo or drag &amp; drop (PNG, SVG, JPG, WebP)
                  </p>
                  <span className="text-[11px] text-zinc-500">
                    Transparent PNG or SVG recommended for crisp header display
                  </span>
                </div>
              )}

              {/* Direct Logo Image URL Input */}
              <div className="text-xs">
                <label className="block text-zinc-700 font-medium mb-1">
                  Or Paste Logo Image URL
                </label>
                <input
                  type="text"
                  value={brandDraft.logoUrl.startsWith('data:') ? '' : brandDraft.logoUrl}
                  onChange={(e) =>
                    setBrandDraft((prev) => ({
                      ...prev,
                      logoUrl: e.target.value,
                      logoDisplayMode:
                        e.target.value && prev.logoDisplayMode === 'text-only'
                          ? 'logo-and-text'
                          : prev.logoDisplayMode
                    }))
                  }
                  placeholder="https://example.com/your-brand-logo.png"
                  className="w-full p-2.5 border border-zinc-300 bg-zinc-50 focus:bg-white focus:border-[#111111] focus:outline-none"
                />
              </div>

              {/* Instant Luxury Vector Emblem Generator */}
              <div className="text-xs space-y-2 pt-1">
                <span className="block text-zinc-700 font-medium">
                  Or Generate Instant Luxury Monogram Logo (Uses Short Monogram &amp; Accent Color)
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => applyPresetSvgLogo('crest')}
                    className="p-2.5 border border-zinc-300 hover:border-[#C59B4E] bg-zinc-50 hover:bg-[#FAF6EC] text-zinc-800 font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B4E]" />
                    <span>Gold Crest Seal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetSvgLogo('monogram')}
                    className="p-2.5 border border-zinc-300 hover:border-[#C59B4E] bg-zinc-50 hover:bg-[#FAF6EC] text-zinc-800 font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B4E]" />
                    <span>Square Monogram</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetSvgLogo('diamond')}
                    className="p-2.5 border border-zinc-300 hover:border-[#C59B4E] bg-zinc-50 hover:bg-[#FAF6EC] text-zinc-800 font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B4E]" />
                    <span>Atelier Diamond</span>
                  </button>
                </div>
              </div>

              {/* Logo Display Mode & Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-100 text-xs">
                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Header &amp; Footer Display Mode
                  </label>
                  <select
                    value={brandDraft.logoDisplayMode}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({
                        ...prev,
                        logoDisplayMode: e.target.value as BrandConfig['logoDisplayMode']
                      }))
                    }
                    className="w-full p-2.5 border border-zinc-300 bg-white"
                  >
                    <option value="logo-and-text">Logo Image + Brand Name Text</option>
                    <option value="text-only">Brand Name Wordmark Only</option>
                    <option value="logo-only">Logo Image Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Logo Height ({brandDraft.logoHeightPx || 36}px)
                  </label>
                  <input
                    type="range"
                    min={24}
                    max={56}
                    value={brandDraft.logoHeightPx || 36}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({
                        ...prev,
                        logoHeightPx: Number(e.target.value)
                      }))
                    }
                    className="w-full accent-[#111111] mt-2 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Brand Name, Monogram, Tagline & Accent */}
            <div className="lg:col-span-6 bg-white border border-zinc-200 p-6 space-y-5 text-xs">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="font-serif text-xl text-zinc-900 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-[#C59B4E]" />
                  <span>Logo Name &amp; Brand Identity</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Configure your main brand wordmark, monogram, editorial tagline, and studio metadata.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-zinc-700 font-medium mb-1">
                    Logo Name / Brand Wordmark *
                  </label>
                  <input
                    type="text"
                    required
                    value={brandDraft.brandName}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({ ...prev, brandName: e.target.value }))
                    }
                    placeholder="e.g. HOUSE OF EM5"
                    className="w-full p-2.5 border border-zinc-300 font-sans font-bold tracking-widest uppercase"
                  />
                </div>

                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Short Monogram / Seal
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={brandDraft.shortMonogram}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({
                        ...prev,
                        shortMonogram: e.target.value.toUpperCase()
                      }))
                    }
                    placeholder="e.g. EM5"
                    className="w-full p-2.5 border border-zinc-300 font-serif font-bold tracking-wider uppercase text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-700 font-medium mb-1">
                  Editorial Tagline / Homepage Heading
                </label>
                <input
                  type="text"
                  value={brandDraft.tagline}
                  onChange={(e) =>
                    setBrandDraft((prev) => ({ ...prev, tagline: e.target.value }))
                  }
                  placeholder="e.g. A Symphony of Fragrance"
                  className="w-full p-2.5 border border-zinc-300 font-serif text-sm"
                />
              </div>

              <div>
                <label className="block text-zinc-700 font-medium mb-1">
                  Brand Story / Storefront Description
                </label>
                <textarea
                  rows={3}
                  value={brandDraft.description}
                  onChange={(e) =>
                    setBrandDraft((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full p-2.5 border border-zinc-300 leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Instagram Community Handle
                  </label>
                  <input
                    type="text"
                    value={brandDraft.instagramHandle}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({ ...prev, instagramHandle: e.target.value }))
                    }
                    placeholder="@houseofem5"
                    className="w-full p-2.5 border border-zinc-300"
                  />
                </div>

                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Primary Brand Accent Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={brandDraft.primaryAccentColor || '#C59B4E'}
                      onChange={(e) =>
                        setBrandDraft((prev) => ({
                          ...prev,
                          primaryAccentColor: e.target.value
                        }))
                      }
                      className="h-9 w-12 border border-zinc-300 cursor-pointer"
                    />
                    <span className="font-mono text-zinc-600">
                      {brandDraft.primaryAccentColor}
                    </span>
                    <div className="flex items-center gap-1 ml-auto">
                      {['#C59B4E', '#D4AF37', '#B76E79', '#71717A', '#111111'].map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() =>
                            setBrandDraft((prev) => ({ ...prev, primaryAccentColor: hex }))
                          }
                          style={{ backgroundColor: hex }}
                          className="w-5 h-5 rounded-full border border-zinc-300 cursor-pointer"
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Footer Copyright Notice
                  </label>
                  <input
                    type="text"
                    value={brandDraft.copyrightText}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({ ...prev, copyrightText: e.target.value }))
                    }
                    className="w-full p-2.5 border border-zinc-300"
                  />
                </div>

                <div>
                  <label className="block text-zinc-700 font-medium mb-1">
                    Studio Dispatch Location (Invoices)
                  </label>
                  <input
                    type="text"
                    value={brandDraft.studioLocation}
                    onChange={(e) =>
                      setBrandDraft((prev) => ({ ...prev, studioLocation: e.target.value }))
                    }
                    className="w-full p-2.5 border border-zinc-300"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Announcement Bar Messages Editor */}
          <div className="bg-white border border-zinc-200 p-6 space-y-4 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-3">
              <div>
                <h3 className="font-serif text-xl text-zinc-900 flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-[#C59B4E]" />
                  <span>Top Announcement Bar Messages</span>
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Customize the rotating promotional offers displayed at the very top of your storefront.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {brandDraft.announcementMessages.map((msg, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-6 text-center font-mono text-zinc-400">#{idx + 1}</span>
                  <input
                    type="text"
                    value={msg}
                    onChange={(e) => {
                      const updated = [...brandDraft.announcementMessages];
                      updated[idx] = e.target.value;
                      setBrandDraft((prev) => ({ ...prev, announcementMessages: updated }));
                    }}
                    className="flex-1 p-2 border border-zinc-300"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = brandDraft.announcementMessages.filter((_, i) => i !== idx);
                      setBrandDraft((prev) => ({ ...prev, announcementMessages: updated }));
                    }}
                    className="p-2 text-zinc-400 hover:text-rose-600 cursor-pointer"
                    title="Remove message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <input
                type="text"
                value={newAnnouncementText}
                onChange={(e) => setNewAnnouncementText(e.target.value)}
                placeholder="Add new announcement offer (e.g. Buy 2 Get 1 Complimentary Travel Spray)..."
                className="flex-1 p-2.5 border border-zinc-300 bg-zinc-50"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newAnnouncementText.trim()) return;
                  setBrandDraft((prev) => ({
                    ...prev,
                    announcementMessages: [...prev.announcementMessages, newAnnouncementText.trim()]
                  }));
                  setNewAnnouncementText('');
                }}
                className="px-4 py-2.5 bg-zinc-900 text-white uppercase tracking-wider font-semibold cursor-pointer flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Message</span>
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleResetBranding}
              className="px-5 py-3 border border-zinc-300 hover:border-zinc-900 text-zinc-700 text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              Restore Default Branding
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-[#111111] hover:bg-zinc-800 text-[#E6C674] text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer flex items-center gap-2 shadow-md"
            >
              <Save className="w-4 h-4" />
              <span>Save Branding Changes</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
