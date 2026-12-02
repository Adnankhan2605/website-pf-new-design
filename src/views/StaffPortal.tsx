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
  ProjectionLevel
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
  CheckCircle2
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
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'inventory'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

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
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#C59B4E] font-medium flex items-center gap-2">
            <span>HOUSE OF EM5</span>
            <span aria-hidden="true">·</span>
            <span>Studio Inventory &amp; Order Console</span>
          </div>
          <h1 className="font-serif text-3xl text-white mt-1">
            Catalog &amp; Fulfillment Portal
          </h1>
          <p className="text-xs text-zinc-300 font-light mt-0.5">
            Manage perfume sprays, solid balms, elixirs, stock counts, and customer orders.
          </p>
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
      <div className="flex border-b border-zinc-200 text-xs uppercase tracking-wider mb-6">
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
    </div>
  );
};
