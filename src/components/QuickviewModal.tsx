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
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-white text-[#111111] border border-[#E5E5E5] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
          <button
            onClick={() => setQuickviewProduct(null)}
            aria-label="Close Quickview"
            className="absolute top-4 right-4 p-1.5 text-[#666666] hover:text-[#111111] transition-colors z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Image */}
            <div className="md:col-span-6 bg-[#F7F5F2] p-8 flex items-center justify-center relative min-h-[300px]">
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="px-2 py-0.5 bg-white border border-[#E5E5E5] text-[#111111] text-[10px] font-medium">
                  {quickviewProduct.season}
                </span>
                <span className="px-2 py-0.5 bg-[#111111] text-white text-[10px] font-medium">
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

            {/* Right Content */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[11px] uppercase tracking-widest text-[#666666]">
                  {quickviewProduct.format}
                </span>
                <h2 className="font-sans text-lg font-bold text-[#111111] pr-6">
                  {quickviewProduct.name}
                </h2>

                {/* Price */}
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xl font-bold text-[#111111] tabular-nums">
                    {formatPrice(currentPrice)}
                  </span>
                  {quickviewProduct.mrp > currentPrice && (
                    <>
                      <span className="text-sm text-[#666666] line-through tabular-nums">
                        {formatPrice(quickviewProduct.mrp)}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#B91C1C] text-white text-[10px] font-semibold uppercase">
                        Sale
                      </span>
                    </>
                  )}
                </div>

                {/* Notes Line */}
                <p className="text-xs text-[#666666] font-medium">
                  Notes: {quickviewProduct.notesLine}
                </p>

                <p className="text-xs text-[#666666] font-light leading-relaxed line-clamp-3">
                  {quickviewProduct.description}
                </p>

                {/* Size Selector */}
                <div className="pt-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#111111] font-semibold mb-1.5">
                    Size: {selectedVolume}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickviewProduct.availableVolumes.map((vol) => (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => setSelectedVolume(vol)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          selectedVolume === vol
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
                        }`}
                      >
                        {vol} — {formatPrice(quickviewProduct.volumePrices[vol] ?? currentPrice)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-3 pt-4 border-t border-[#E5E5E5]">
                <div className="flex items-center gap-3">
                  {/* - / + Quantity Selector */}
                  <div className="flex items-center border border-[#E5E5E5] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2.5 text-[#111111] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 text-[#111111] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isSoldOut}
                    onClick={handleAdd}
                    className={`flex-1 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isSoldOut
                        ? 'bg-[#F7F5F2] text-[#666666] border border-[#E5E5E5] cursor-not-allowed'
                        : 'bg-[#111111] hover:bg-zinc-800 text-white cursor-pointer'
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
                  className="w-full text-center text-xs text-[#666666] hover:text-[#111111] underline cursor-pointer"
                >
                  View Full Product Details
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
  const { isAuthModalOpen, setIsAuthModalOpen, loginUser, showToast } = useStore();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  if (!isAuthModalOpen) return null;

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
    loginUser(displayName, email);
  };

  const handleGoogleContinue = () => {
    loginUser('Aarav Sharma', 'aarav.sharma@gmail.com');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => setIsAuthModalOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-md bg-white text-[#111111] border border-[#E5E5E5] shadow-2xl p-6 sm:p-8">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            aria-label="Close Login"
            className="absolute top-4 right-4 p-1.5 text-[#666666] hover:text-[#111111] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center space-y-1 mb-6">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#111111]">
              HOUSE OF EM5
            </span>
            <h2 className="font-serif text-2xl text-[#111111]">
              {mode === 'login' ? 'Sign In to Your Account' : 'Create Your EM5 Account'}
            </h2>
            <p className="text-xs text-[#666666]">
              Your shopping bag items and slab discounts are automatically saved.
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 border border-[#E5E5E5] mb-5 text-xs font-semibold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2.5 cursor-pointer transition-colors ${
                mode === 'login' ? 'bg-[#111111] text-white' : 'bg-[#F7F5F2] text-[#666666]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2.5 cursor-pointer transition-colors ${
                mode === 'signup' ? 'bg-[#111111] text-white' : 'bg-[#F7F5F2] text-[#666666]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleContinue}
            className="w-full py-2.5 px-4 border border-[#E5E5E5] hover:border-[#111111] bg-white text-xs font-medium text-[#111111] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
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
            <span>Continue with Google</span>
          </button>

          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5E5E5]" />
            </div>
            <span className="relative bg-white px-3 text-[11px] text-[#666666]">
              or continue with email
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {mode === 'signup' && (
              <div>
                <label className="block text-[#111111] font-medium mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 absolute left-3 top-3 text-[#666666]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full pl-9 pr-3 py-2.5 border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[#111111] font-medium mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-[#666666]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-3 py-2.5 border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#111111] font-medium mb-1">Password *</label>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 absolute left-3 top-3 text-[#666666]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-9 pr-10 py-2.5 border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-2.5 text-[#666666] hover:text-[#111111] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#111111] hover:bg-zinc-800 text-white text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer mt-2"
            >
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
