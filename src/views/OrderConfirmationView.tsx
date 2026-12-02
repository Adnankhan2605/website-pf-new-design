import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  CheckCircle2,
  Printer,
  ArrowRight
} from 'lucide-react';

export const OrderConfirmationView: React.FC = () => {
  const { selectedOrder, orders, formatPrice, setActiveView, brandConfig } = useStore();

  const order = selectedOrder || orders[0];

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center">
        <h2 className="font-serif text-2xl text-zinc-800">No Order Found</h2>
        <button
          onClick={() => setActiveView('home')}
          className="mt-4 px-6 py-2.5 bg-[#111111] text-[#E6C674] text-xs uppercase tracking-wider cursor-pointer"
        >
          Return Home
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Printable Receipt Card */}
      <div className="bg-white border-2 border-[#C59B4E] p-8 sm:p-12 shadow-xl relative">
        <div className="text-center border-b border-zinc-200 pb-8 space-y-2">
          {brandConfig.logoUrl ? (
            <img
              src={brandConfig.logoUrl}
              alt={brandConfig.brandName}
              className="h-12 w-auto mx-auto object-contain"
            />
          ) : (
            <div className="w-12 h-12 mx-auto rounded-full bg-[#111111] text-[#E6C674] flex items-center justify-center font-serif text-sm font-bold tracking-wider shadow-md">
              {brandConfig.shortMonogram || 'EM5'}
            </div>
          )}
          <h1 className="font-serif text-3xl tracking-[0.16em] text-[#111111] uppercase font-medium">
            {brandConfig.brandName || 'HOUSE OF EM5'}
          </h1>
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#8F6A24]">
            Accessible Luxury Perfumery · Official Tax Invoice
          </p>
          <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-emerald-800 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Order #{order.id} Confirmed</span>
          </div>
        </div>

        {/* Dispatch & Delivery Timeline */}
        <div className="mt-8 p-4 bg-[#FAFAFA] border border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">Order Date</span>
            <span className="font-medium text-zinc-900">{order.date}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">Status</span>
            <span className="font-medium text-amber-800">{order.status}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">AWB / Tracking ID</span>
            <span className="font-mono text-zinc-900 font-semibold">{order.trackingNumber}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">Estimated Delivery</span>
            <span className="font-medium text-zinc-900">{order.estimatedDelivery}</span>
          </div>
        </div>

        {/* Customer & Address */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-zinc-700 border-b border-zinc-200 pb-8">
          <div>
            <h4 className="font-semibold text-zinc-900 uppercase tracking-wider text-[11px] mb-2">
              Billed To
            </h4>
            <p className="font-serif text-sm font-semibold text-zinc-900">{order.customer.name}</p>
            <p className="text-zinc-500">{order.customer.email}</p>
            <p className="text-zinc-500">{order.customer.phone}</p>
          </div>

          <div>
            <h4 className="font-semibold text-zinc-900 uppercase tracking-wider text-[11px] mb-2">
              Shipping Destination
            </h4>
            <p>{order.customer.address} {order.customer.apartment || ''}</p>
            <p>{order.customer.city}, {order.customer.postalCode}</p>
            <p>{order.customer.country}</p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="mt-8 space-y-4">
          <h4 className="font-semibold text-zinc-900 uppercase tracking-wider text-xs">
            Ordered Fragrances
          </h4>

          <div className="divide-y divide-zinc-200">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-4 flex justify-between items-start text-xs">
                <div>
                  <h5 className="font-serif text-base font-semibold text-zinc-900">
                    {item.product.name}
                  </h5>
                  <p className="text-zinc-500 font-light mt-0.5">
                    {item.product.format} · {item.selectedVolume} × {item.quantity}
                  </p>
                  {item.engravingText && (
                    <p className="text-[10px] text-[#8F6A24] mt-1">
                      Cap Monogram / Note: &quot;{item.engravingText}&quot;
                    </p>
                  )}
                  {item.complimentarySamples.length > 0 && (
                    <p className="text-[10px] text-zinc-500 mt-0.5">
                      Complimentary 2ml Vials: {item.complimentarySamples.join(', ')}
                    </p>
                  )}
                </div>
                <span className="font-serif font-semibold text-zinc-900 tabular-nums">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Receipt Totals */}
        <div className="mt-6 pt-4 border-t border-zinc-200 space-y-2 text-xs text-zinc-600">
          <div className="flex justify-between">
            <span>Subtotal (Incl. GST)</span>
            <span className="font-mono text-zinc-900 tabular-nums">{formatPrice(order.subtotal)}</span>
          </div>

          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-800">
              <span>Promo Discount ({order.promoCode || 'EM5'})</span>
              <span className="font-mono tabular-nums">-{formatPrice(order.discount)}</span>
            </div>
          )}

          <div className="flex justify-between">
            <span>Courier Shipping</span>
            <span>{order.shippingFee === 0 ? 'Free' : formatPrice(order.shippingFee)}</span>
          </div>

          <div className="flex justify-between text-lg font-serif font-bold text-zinc-900 pt-3 border-t border-zinc-200">
            <span>Total ({order.paymentMethod.toUpperCase()})</span>
            <span className="tabular-nums text-xl text-[#111111]">{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-10 pt-6 border-t border-zinc-200 text-center space-y-1 text-zinc-500 text-[11px] font-light">
          <p>Thank you for choosing {brandConfig.brandName || 'House of EM5'}.</p>
          <p className="text-zinc-400">
            Dispatched from {brandConfig.brandName || 'House of EM5'} Studio, {brandConfig.studioLocation || 'Indore, Madhya Pradesh, India'}.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-6 py-3 border border-zinc-300 hover:border-zinc-800 text-zinc-700 hover:text-zinc-900 text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer font-medium"
          >
            <Printer className="w-4 h-4" />
            <span>Print Invoice</span>
          </button>

          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3 bg-[#111111] hover:bg-zinc-800 text-[#E6C674] text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
