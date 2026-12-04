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
      <div className="max-w-2xl mx-auto py-24 px-4 text-center bg-[#FAF3EB]">
        <h2 className="font-serif text-2xl text-[#3B1020]">No Order Found</h2>
        <button
          onClick={() => setActiveView('home')}
          className="mt-4 px-6 py-2.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs uppercase tracking-wider font-bold cursor-pointer"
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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 bg-[#FAF3EB] text-[#2A0D18]">
      {/* Printable Receipt Card */}
      <div className="bg-[#F3E8DC] border-2 border-[#C59B56] p-8 sm:p-12 shadow-xl relative">
        <div className="text-center border-b border-[#E5D7C8] pb-8 space-y-2">
          {brandConfig.logoUrl ? (
            <img
              src={brandConfig.logoUrl}
              alt={brandConfig.brandName}
              className="h-12 w-auto mx-auto object-contain"
            />
          ) : (
            <div className="w-12 h-12 mx-auto rounded-full bg-[#3B1020] text-[#FAF3EB] flex items-center justify-center font-serif text-sm font-bold tracking-wider shadow-md">
              {brandConfig.shortMonogram || 'DAA'}
            </div>
          )}
          <h1 className="font-serif text-3xl tracking-[0.16em] text-[#3B1020] uppercase font-bold">
            {brandConfig.brandName || 'DAL AL AREEJ'}
          </h1>
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#C59B56] font-bold">
            Accessible Luxury Perfumery · Official Tax Invoice
          </p>
          <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-[#2A0D18] font-bold">
            <CheckCircle2 className="w-4 h-4 text-[#C59B56]" />
            <span>Order #{order.id} Confirmed</span>
          </div>
        </div>

        {/* Dispatch & Delivery Timeline */}
        <div className="mt-8 p-4 bg-[#FAF3EB] border border-[#E5D7C8] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B4C58] font-semibold block">Order Date</span>
            <span className="font-bold text-[#2A0D18]">{order.date}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B4C58] font-semibold block">Status</span>
            <span className="font-bold text-[#3B1020]">{order.status}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B4C58] font-semibold block">AWB / Tracking ID</span>
            <span className="font-mono text-[#2A0D18] font-bold">{order.trackingNumber}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#6B4C58] font-semibold block">Estimated Delivery</span>
            <span className="font-bold text-[#2A0D18]">{order.estimatedDelivery}</span>
          </div>
        </div>

        {/* Customer & Address */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#6B4C58] border-b border-[#E5D7C8] pb-8">
          <div>
            <h4 className="font-bold text-[#3B1020] uppercase tracking-wider text-[11px] mb-2">
              Billed To
            </h4>
            <p className="font-serif text-sm font-bold text-[#2A0D18]">{order.customer.name}</p>
            <p className="text-[#6B4C58]">{order.customer.email}</p>
            <p className="text-[#6B4C58]">{order.customer.phone}</p>
          </div>

          <div>
            <h4 className="font-bold text-[#3B1020] uppercase tracking-wider text-[11px] mb-2">
              Shipping Destination
            </h4>
            <p>{order.customer.address} {order.customer.apartment || ''}</p>
            <p>{order.customer.city}, {order.customer.postalCode}</p>
            <p>{order.customer.country}</p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="mt-8 space-y-4">
          <h4 className="font-bold text-[#3B1020] uppercase tracking-wider text-xs">
            Ordered Fragrances
          </h4>

          <div className="divide-y divide-[#E5D7C8]">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-4 flex justify-between items-start text-xs">
                <div>
                  <h5 className="font-serif text-base font-bold text-[#2A0D18]">
                    {item.product.name}
                  </h5>
                  <p className="text-[#6B4C58] mt-0.5">
                    {item.product.format} · {item.selectedVolume} × {item.quantity}
                  </p>
                  {item.engravingText && (
                    <p className="text-[10px] text-[#3B1020] font-bold mt-1">
                      Cap Monogram / Note: &quot;{item.engravingText}&quot;
                    </p>
                  )}
                  {item.complimentarySamples.length > 0 && (
                    <p className="text-[10px] text-[#6B4C58] mt-0.5">
                      Complimentary 2ml Vials: {item.complimentarySamples.join(', ')}
                    </p>
                  )}
                </div>
                <span className="font-serif font-bold text-[#2A0D18] tabular-nums">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Receipt Totals */}
        <div className="mt-6 pt-4 border-t border-[#E5D7C8] space-y-2 text-xs text-[#6B4C58]">
          <div className="flex justify-between">
            <span>Subtotal (Incl. GST)</span>
            <span className="font-mono text-[#2A0D18] font-semibold tabular-nums">{formatPrice(order.subtotal)}</span>
          </div>

          {order.discount > 0 && (
            <div className="flex justify-between text-[#3B1020] font-bold">
              <span>Promo Discount ({order.promoCode || 'EM5'})</span>
              <span className="font-mono tabular-nums">-{formatPrice(order.discount)}</span>
            </div>
          )}

          <div className="flex justify-between">
            <span>Courier Shipping</span>
            <span>{order.shippingFee === 0 ? 'Free' : formatPrice(order.shippingFee)}</span>
          </div>

          <div className="flex justify-between text-lg font-serif font-bold text-[#2A0D18] pt-3 border-t border-[#E5D7C8]">
            <span>Total ({order.paymentMethod.toUpperCase()})</span>
            <span className="tabular-nums text-xl text-[#3B1020]">{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-10 pt-6 border-t border-[#E5D7C8] text-center space-y-1 text-[#6B4C58] text-[11px]">
          <p className="font-semibold text-[#2A0D18]">Thank you for choosing {brandConfig.brandName || 'Dal Al Areej'}.</p>
          <p>
            Dispatched from {brandConfig.brandName || 'Dal Al Areej'} Studio, {brandConfig.studioLocation || 'Indore, Madhya Pradesh, India'}.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-6 py-3 border border-[#E5D7C8] hover:border-[#C59B56] text-[#2A0D18] hover:text-[#3B1020] text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer font-bold bg-[#FAF3EB]"
          >
            <Printer className="w-4 h-4 text-[#C59B56]" />
            <span>Print Invoice</span>
          </button>

          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
