import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderCustomer } from '../types';
import {
  X,
  ShieldCheck,
  CreditCard,
  Lock,
  Smartphone,
  Banknote
} from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    formatPrice,
    effectiveDiscountPercent,
    effectiveDiscountAmount,
    effectiveDiscountLabel,
    isCheckoutModalOpen,
    setIsCheckoutModalOpen,
    placeOrder,
    showToast
  } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customer, setCustomer] = useState<OrderCustomer>({
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.in',
    phone: '+91 98201 55412',
    address: '100 Feet Road, Indiranagar',
    apartment: 'Flat 304, Palm Crest',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560038',
    country: 'India'
  });

  const [cardData, setCardData] = useState({
    number: '•••• •••• •••• 4242',
    name: 'AARAV SHARMA',
    expiry: '12/28',
    cvv: '849'
  });

  const [upiId, setUpiId] = useState('aarav@okhdfcbank');

  if (!isCheckoutModalOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 999;
  const baseShippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const shippingFee = deliveryMethod === 'express' ? 199 : baseShippingFee;
  const total = Math.max(0, cartSubtotal - effectiveDiscountAmount + shippingFee);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.email || !customer.address || !customer.city || !customer.postalCode) {
      showToast('Incomplete Address', 'Please complete all required delivery fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder({
        items: cart,
        subtotal: cartSubtotal,
        discount: effectiveDiscountAmount,
        promoCode: effectiveDiscountLabel || undefined,
        shippingFee,
        total,
        deliveryMethod,
        customer,
        paymentMethod
      });
      setIsSubmitting(false);
      setIsCheckoutModalOpen(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={() => !isSubmitting && setIsCheckoutModalOpen(false)}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
      />

      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="relative w-full max-w-4xl bg-white text-[#111111] shadow-2xl border border-[#E5E5E5] overflow-hidden">
          {/* Header */}
          <div className="bg-[#111111] text-white px-8 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-white" />
              <div>
                <h2 className="font-sans text-lg font-bold tracking-[0.18em] uppercase">
                  HOUSE OF EM5 — Secure Checkout
                </h2>
                <p className="text-[11px] text-zinc-300">
                  Free Shipping above 999 INR · Automatic 10% / 20% Slab Savings
                </p>
              </div>
            </div>
            <button
              onClick={() => !isSubmitting && setIsCheckoutModalOpen(false)}
              className="text-zinc-400 hover:text-white transition-colors p-1 cursor-pointer"
              aria-label="Close Checkout"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Delivery Address */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#111111] font-bold border-b border-[#E5E5E5] pb-2 mb-4">
                    1. Shipping Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.name}
                        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                        Street Address / Landmark *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.address}
                        onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={customer.postalCode}
                          onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#666666] mb-1">
                          Country *
                        </label>
                        <input
                          type="text"
                          required
                          value={customer.country}
                          onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Delivery Options */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#111111] font-bold border-b border-[#E5E5E5] pb-2 mb-3">
                    2. Courier Method
                  </h3>
                  <div className="space-y-2">
                    <label
                      onClick={() => setDeliveryMethod('standard')}
                      className={`flex items-start justify-between p-3.5 border cursor-pointer transition-all ${
                        deliveryMethod === 'standard'
                          ? 'border-[#111111] bg-[#F7F5F2]'
                          : 'border-[#E5E5E5] bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={deliveryMethod === 'standard'}
                          onChange={() => setDeliveryMethod('standard')}
                          className="mt-1 accent-[#111111]"
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#111111]">
                            Standard Surface / Air Courier
                          </p>
                          <p className="text-[11px] text-[#666666] mt-0.5">
                            3–5 business days · Free on orders above Rs. 999
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#111111]">
                        {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'FREE' : formatPrice(99)}
                      </span>
                    </label>

                    <label
                      onClick={() => setDeliveryMethod('express')}
                      className={`flex items-start justify-between p-3.5 border cursor-pointer transition-all ${
                        deliveryMethod === 'express'
                          ? 'border-[#111111] bg-[#F7F5F2]'
                          : 'border-[#E5E5E5] bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={deliveryMethod === 'express'}
                          onChange={() => setDeliveryMethod('express')}
                          className="mt-1 accent-[#111111]"
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#111111]">
                            Priority Air Express
                          </p>
                          <p className="text-[11px] text-[#666666] mt-0.5">
                            1–2 business days across metro cities
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#111111]">
                        {formatPrice(199)}
                      </span>
                    </label>
                  </div>
                </div>

                {/* 3. Payment Method */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#111111] font-bold border-b border-[#E5E5E5] pb-2 mb-3">
                    3. Payment Method
                  </h3>
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-2.5 text-xs text-center border transition-all cursor-pointer ${
                        paymentMethod === 'upi'
                          ? 'border-[#111111] bg-[#111111] text-white font-semibold'
                          : 'border-[#E5E5E5] bg-white text-[#666666]'
                      }`}
                    >
                      <Smartphone className="w-4 h-4 mx-auto mb-1" />
                      <span>UPI / GPay</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2.5 text-xs text-center border transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'border-[#111111] bg-[#111111] text-white font-semibold'
                          : 'border-[#E5E5E5] bg-white text-[#666666]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 mx-auto mb-1" />
                      <span>Card</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-2.5 text-xs text-center border transition-all cursor-pointer ${
                        paymentMethod === 'cod'
                          ? 'border-[#111111] bg-[#111111] text-white font-semibold'
                          : 'border-[#E5E5E5] bg-white text-[#666666]'
                      }`}
                    >
                      <Banknote className="w-4 h-4 mx-auto mb-1" />
                      <span>Cash on Delivery</span>
                    </button>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="p-4 bg-[#F7F5F2] border border-[#E5E5E5] text-xs space-y-2">
                      <p className="text-[#111111] font-medium">Enter your UPI ID (GPay, PhonePe, Paytm):</p>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full px-3 py-2 border border-[#E5E5E5] bg-white font-mono"
                      />
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="p-4 bg-[#F7F5F2] border border-[#E5E5E5] space-y-3 text-xs">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={cardData.number}
                          onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-[#E5E5E5] font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">
                            Expires
                          </label>
                          <input
                            type="text"
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-[#E5E5E5] font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">
                            CVV
                          </label>
                          <input
                            type="password"
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            className="w-full px-3 py-2 bg-white border border-[#E5E5E5] font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-4 bg-[#F7F5F2] border border-[#E5E5E5] text-xs space-y-1 text-[#111111]">
                      <p className="font-semibold">Cash on Delivery (COD)</p>
                      <p className="text-[11px] text-[#666666] leading-relaxed">
                        Pay <span className="font-bold text-[#111111]">{formatPrice(total)}</span> at doorstep upon delivery.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <div className="lg:col-span-5 bg-[#F7F5F2] p-6 border border-[#E5E5E5] flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl text-[#111111] border-b border-[#E5E5E5] pb-3 mb-4">
                    Order Summary
                  </h3>

                  <div className="space-y-3.5 max-h-64 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-start text-xs pb-3 border-b border-[#E5E5E5]">
                        <div>
                          <p className="font-semibold text-[#111111]">{item.product.name}</p>
                          <p className="text-[11px] text-[#666666]">
                            Size: {item.selectedVolume} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold text-[#111111] tabular-nums">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculations */}
                  <div className="mt-6 space-y-2 text-xs text-[#666666] border-t border-[#E5E5E5] pt-4">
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
                          <span className="text-emerald-700 font-semibold">FREE</span>
                        ) : (
                          formatPrice(shippingFee)
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between text-base font-bold text-[#111111] pt-3 border-t border-[#E5E5E5]">
                      <span>Total Payable</span>
                      <span className="text-lg tabular-nums">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E5E5] space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#111111] hover:bg-zinc-800 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Processing Order...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Complete Order ({formatPrice(total)})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
