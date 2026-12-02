import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { LuxuryBottle } from './LuxuryBottle';
import { X, Trash2, Plus, Minus, ArrowRight, Sparkles, Tag, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
    formatPrice,
    activePromo,
    applyPromoCode,
    removePromoCode,
    autoDiscountPercent,
    effectiveDiscountPercent,
    effectiveDiscountAmount,
    effectiveDiscountLabel,
    setIsCheckoutModalOpen,
    openProductDetail
  } = useStore();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartDrawerOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 999;
  const TIER_10_THRESHOLD = 1499;
  const TIER_20_THRESHOLD = 2499;
  const FLAT_SHIPPING_FEE = 99;

  // Multi-tier progress bar up to Rs. 2,499
  const progressPercent = Math.min(100, (cartSubtotal / TIER_20_THRESHOLD) * 100);
  const shippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const finalTotal = Math.max(0, cartSubtotal - effectiveDiscountAmount);

  const getNextTierMessage = () => {
    if (cartSubtotal < FREE_SHIPPING_THRESHOLD) {
      return `Add ${formatPrice(FREE_SHIPPING_THRESHOLD - cartSubtotal)} more to unlock Free Shipping & COD Eligibility`;
    }
    if (cartSubtotal < TIER_10_THRESHOLD) {
      return `Free Shipping unlocked! Add ${formatPrice(TIER_10_THRESHOLD - cartSubtotal)} more for FLAT 10% OFF`;
    }
    if (cartSubtotal < TIER_20_THRESHOLD) {
      return `FLAT 10% OFF applied! Add ${formatPrice(TIER_20_THRESHOLD - cartSubtotal)} more for FLAT 20% OFF`;
    }
    return 'Maximum tier unlocked: Free Shipping + FLAT 20% OFF Automatically Applied!';
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoInput('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    setIsCheckoutModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white text-[#111111] shadow-2xl flex flex-col border-l border-[#E5E5E5]">
          {/* Header */}
          <div className="p-5 bg-[#111111] text-white flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl tracking-wide">Shopping Bag ({cartCount})</h2>
              <p className="text-[11px] text-zinc-300 tracking-wider uppercase mt-0.5">
                House of EM5 · Automatic Tiered Savings
              </p>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close Shopping Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tiered Cart Discount Banner */}
          <div className="bg-[#F7F5F2] px-5 py-3.5 border-b border-[#E5E5E5] text-xs space-y-2">
            <p className="font-medium text-[#111111] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
              <span>{getNextTierMessage()}</span>
            </p>

            {/* Progress bar with 3 milestones */}
            <div className="w-full bg-zinc-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#111111] h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 text-[10px] text-[#666666] pt-0.5">
              <div className={`flex items-center gap-1 ${cartSubtotal >= 999 ? 'text-emerald-700 font-semibold' : ''}`}>
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Rs. 999 Free Ship</span>
              </div>
              <div className={`flex items-center justify-center gap-1 ${cartSubtotal >= 1499 ? 'text-emerald-700 font-semibold' : ''}`}>
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Rs. 1,499 (10% Off)</span>
              </div>
              <div className={`flex items-center justify-end gap-1 ${cartSubtotal >= 2499 ? 'text-emerald-700 font-semibold' : ''}`}>
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Rs. 2,499 (20% Off)</span>
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#F7F5F2] flex items-center justify-center text-[#666666]">
                  <Sparkles className="w-7 h-7 text-[#111111]" />
                </div>
                <h3 className="font-serif text-xl text-[#111111]">Your shopping bag is empty</h3>
                <p className="text-xs text-[#666666] font-light max-w-xs mx-auto leading-relaxed">
                  Explore our Featured Eau De Parfums, Private Blends, Solid Perfumes, and Discovery Sets.
                </p>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="mt-4 px-6 py-2.5 bg-[#111111] text-white hover:bg-zinc-800 text-xs uppercase tracking-widest transition-colors font-semibold cursor-pointer"
                >
                  Shop All Perfumes
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-5 border-b border-[#E5E5E5] last:border-0"
                >
                  {/* Bottle Thumbnail */}
                  <div
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      openProductDetail(item.product.id);
                    }}
                    className="w-20 h-24 bg-[#F7F5F2] flex items-center justify-center p-1.5 cursor-pointer shrink-0 overflow-hidden border border-[#E5E5E5]"
                  >
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <LuxuryBottle
                        product={item.product}
                        size="sm"
                        volume={item.selectedVolume}
                        showPedestal={false}
                        className="w-full h-full"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <button
                          onClick={() => {
                            setIsCartDrawerOpen(false);
                            openProductDetail(item.product.id);
                          }}
                          className="text-left font-sans text-xs font-semibold text-[#111111] hover:text-[#666666] transition-colors line-clamp-1 cursor-pointer"
                        >
                          {item.product.name}
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#666666] hover:text-[#111111] p-1 transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-[#666666] flex items-center gap-1.5 mt-0.5">
                        <span>Size: {item.selectedVolume}</span>
                        <span>·</span>
                        <span>{formatPrice(item.unitPrice)}</span>
                      </div>

                      {item.complimentarySamples && item.complimentarySamples.length > 0 && (
                        <p className="mt-1.5 text-[10px] text-[#666666] truncate">
                          + Free Samples: {item.complimentarySamples.join(', ')}
                        </p>
                      )}
                    </div>

                    {/* Stepper & Line Total */}
                    <div className="flex items-center justify-between mt-3 pt-1">
                      <div className="flex items-center border border-[#E5E5E5] bg-white">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-[#F7F5F2] text-[#111111] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-[#F7F5F2] text-[#111111] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#111111] tabular-nums">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 bg-[#F7F5F2] border-t border-[#E5E5E5] space-y-3.5">
              {/* Automatic or Manual Promo Banner */}
              {autoDiscountPercent > 0 && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2 font-medium">
                    <Tag className="w-3.5 h-3.5 text-emerald-700" />
                    <span>FLAT {autoDiscountPercent}% OFF Automatically Applied</span>
                  </div>
                  <span className="font-bold tabular-nums">-{formatPrice(effectiveDiscountAmount)}</span>
                </div>
              )}

              <div>
                {activePromo ? (
                  <div className="flex items-center justify-between p-2 bg-white border border-[#E5E5E5] text-xs">
                    <div className="flex items-center gap-2 text-[#111111]">
                      <Tag className="w-3.5 h-3.5" />
                      <span className="font-semibold uppercase">{activePromo.code} ({activePromo.discountPercent}% Off)</span>
                    </div>
                    <button
                      onClick={removePromoCode}
                      className="text-[#666666] hover:text-[#111111] text-[11px] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Discount code (e.g. EM510)"
                      className="flex-1 px-3 py-2 text-xs uppercase bg-white border border-[#E5E5E5] focus:outline-none focus:border-[#111111]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#111111] text-white text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer font-medium"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Price Calculation breakdown */}
              <div className="space-y-1.5 text-xs text-[#666666] border-t border-[#E5E5E5] pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#111111]">{formatPrice(cartSubtotal)}</span>
                </div>

                {effectiveDiscountPercent > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>{effectiveDiscountLabel}</span>
                    <span className="tabular-nums">-{formatPrice(effectiveDiscountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-semibold">FREE (Above Rs. 999)</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold text-[#111111] pt-2 border-t border-[#E5E5E5]">
                  <span>Total</span>
                  <span className="tabular-nums text-base">
                    {formatPrice(finalTotal + shippingFee)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 bg-[#111111] hover:bg-zinc-800 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#666666]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
                <span>
                  {cartSubtotal >= 999
                    ? 'COD Eligible · Free Shipping Active'
                    : 'COD Eligible on orders above Rs. 999'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
