import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Instagram, Facebook, Youtube, Mail } from 'lucide-react';
import { ProductFormat } from '../types';

export const Footer: React.FC = () => {
  const { setActiveView, navigateToCatalog, brandConfig } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const collectionsLinks: { label: string; category: ProductFormat }[] = [
    { label: 'Perfume Spray', category: 'Perfume Spray' },
    { label: 'Hair & Body Mist', category: 'Hair & Body Mist' },
    { label: 'Elixir Series', category: 'Elixir Series' },
    { label: 'Solid Perfume', category: 'Solid Perfume' },
    { label: 'Car Perfume', category: 'Car Perfume' },
    { label: 'Private Blends', category: 'Private Blends' },
  ];

  const moreCollectionsLinks: { label: string; category: ProductFormat | 'Aghori Barbershop' }[] = [
    { label: 'Candle', category: 'Candles' },
    { label: 'Perfume Roll-Ons', category: 'Perfume Roll-Ons' },
    { label: 'Discovery Set', category: 'Discovery Set' },
    { label: 'Order Samples', category: 'Order Samples' },
    { label: 'Aghori Barbershop', category: 'Aghori Barbershop' },
  ];

  const supportLinks = [
    'Shipping',
    'Returns and exchanges',
    'Privacy policy',
    'Terms and conditions',
    'Refund policy',
    'Terms of Service',
    'Contact Us',
  ];

  const showLogoImage =
    Boolean(brandConfig.logoUrl) &&
    (brandConfig.logoDisplayMode === 'logo-only' ||
      brandConfig.logoDisplayMode === 'logo-and-text');

  const showBrandText =
    !brandConfig.logoUrl ||
    brandConfig.logoDisplayMode === 'text-only' ||
    brandConfig.logoDisplayMode === 'logo-and-text';

  return (
    <footer className="bg-[#111111] text-white border-t border-[#222222]">
      {/* Newsletter Strip */}
      <div className="bg-[#F7F5F2] text-[#111111] border-b border-[#E5E5E5] py-14 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#111111] mb-2">
            Don&apos;t miss out
          </h3>
          <p className="text-sm text-[#666666] mb-6">
            Exclusive offers, style tips, and more — delivered to your inbox.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 bg-[#111111] text-white px-6 py-3.5 text-xs uppercase tracking-widest font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Thank you for your subscription</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row items-stretch justify-center gap-2 max-w-lg mx-auto"
            >
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="w-full bg-white border border-[#D4D4D4] pl-10 pr-4 py-3 text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
                />
              </div>
              <button
                type="submit"
                className="bg-[#111111] text-white px-8 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#2A2A2A] transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main 3-Column Links + Brand Footer */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4 pr-6">
            <button
              onClick={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group cursor-pointer inline-flex items-center gap-3"
            >
              {showLogoImage && (
                <img
                  src={brandConfig.logoUrl}
                  alt={brandConfig.brandName}
                  style={{ height: `${brandConfig.logoHeightPx || 36}px` }}
                  className="w-auto object-contain max-w-[150px] bg-white/10 p-1 rounded"
                />
              )}
              {showBrandText && (
                <span className="font-sans text-xl font-extrabold tracking-[0.26em] text-white uppercase block">
                  {brandConfig.brandName || 'HOUSE OF EM5'}
                </span>
              )}
            </button>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {brandConfig.description ||
                'Indulge in the enchanting world of perfumes with House of EM5, the best perfume brand in India.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToCatalog({ category: 'All' });
                }}
                aria-label="Instagram"
                className="w-9 h-9 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToCatalog({ category: 'All' });
                }}
                aria-label="Facebook"
                className="w-9 h-9 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToCatalog({ category: 'All' });
                }}
                aria-label="YouTube"
                className="w-9 h-9 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Collections */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {collectionsLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => navigateToCatalog({ category: item.category })}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: More Collections */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              More Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {moreCollectionsLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => navigateToCatalog({ category: item.category })}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              Support
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {supportLinks.map((label) => (
                <li key={label}>
                  <button
                    onClick={() => {
                      setActiveView('customer-care');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>{brandConfig.copyrightText || 'All rights reserved - EM5 Formulations Pvt Ltd'}</p>
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider text-neutral-500">
            <span>UPI</span>
            <span>•</span>
            <span>VISA</span>
            <span>•</span>
            <span>Mastercard</span>
            <span>•</span>
            <span>RuPay</span>
            <span>•</span>
            <span>COD Eligible</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

