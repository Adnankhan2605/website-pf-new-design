import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { LuxuryBottle } from './LuxuryBottle';
import { Product } from '../types';
import { Search, X, ArrowRight } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const {
    products,
    isSearchModalOpen,
    setIsSearchModalOpen,
    openProductDetail,
    formatPrice
  } = useStore();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const getMinPrice = (p: Product): number => {
    const vals = Object.values(p.volumePrices).filter((v): v is number => typeof v === 'number');
    return vals.length > 0 ? Math.min(...vals) : p.mrp;
  };

  const cleanQuery = query.toLowerCase().trim();

  const matchingProducts = cleanQuery
    ? products.filter((p) => {
        const inName = p.name.toLowerCase().includes(cleanQuery);
        const inSub = p.frenchSubtitle.toLowerCase().includes(cleanQuery);
        const inInspired = (p.inspiredBy || '').toLowerCase().includes(cleanQuery);
        const inFormat = p.format.toLowerCase().includes(cleanQuery);
        const inFamily = p.scentFamily.toLowerCase().includes(cleanQuery);
        const inConc = p.concentration.toLowerCase().includes(cleanQuery);
        const inDesc = p.description.toLowerCase().includes(cleanQuery);
        const inTop = p.notes.top.some((n) => n.toLowerCase().includes(cleanQuery));
        const inHeart = p.notes.heart.some((n) => n.toLowerCase().includes(cleanQuery));
        const inBase = p.notes.base.some((n) => n.toLowerCase().includes(cleanQuery));
        return (
          inName ||
          inSub ||
          inInspired ||
          inFormat ||
          inFamily ||
          inConc ||
          inDesc ||
          inTop ||
          inHeart ||
          inBase
        );
      })
    : [];

  const popularSearches = ['Aghori', 'Barbershop', 'Oud', 'Solid Perfume', 'Aventus', 'Tobacco'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={() => setIsSearchModalOpen(false)}
        className="fixed inset-0 bg-[#2A0A15]/70 backdrop-blur-sm transition-opacity animate-in fade-in"
      />

      <div className="flex min-h-screen items-start justify-center pt-16 sm:pt-24 px-4 pb-10">
        <div className="relative w-full max-w-2xl bg-[#FAF3EB] text-[#2A0D18] shadow-2xl border border-[#E5D7C8] p-6 sm:p-8 animate-in slide-in-from-top-4">
          {/* Close button */}
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="absolute top-6 right-6 text-[#6B4C58] hover:text-[#2A0D18] transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Search Input */}
          <div className="border-b border-[#E5D7C8] pb-4 pr-10">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-[#C59B56] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search perfumes, notes, solid balms, or inspirations..."
                className="w-full bg-transparent text-lg sm:text-xl font-serif placeholder-[#6B4C58]/60 text-[#2A0D18] focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-[#3B1020] hover:underline text-xs uppercase font-bold cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick Search Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#6B4C58] font-semibold">Trending:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 bg-[#F3E8DC] border border-[#E5D7C8] hover:bg-[#3B1020] hover:border-[#3B1020] text-[#2A0D18] hover:text-[#FAF3EB] text-[11px] font-semibold transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Search Results */}
          <div className="mt-6 max-h-[60vh] overflow-y-auto space-y-3 pr-2">
            {cleanQuery && matchingProducts.length === 0 ? (
              <div className="py-12 text-center text-[#6B4C58]">
                <p className="font-serif text-lg text-[#3B1020] font-bold">
                  No scents found matching &quot;{query}&quot;
                </p>
                <p className="text-xs text-[#6B4C58] mt-1">
                  Try searching for Aghori, Viking, Constant, Oud, or Solid Perfume.
                </p>
              </div>
            ) : cleanQuery ? (
              matchingProducts.map((perfume) => (
                <div
                  key={perfume.id}
                  onClick={() => {
                    setIsSearchModalOpen(false);
                    openProductDetail(perfume.id);
                  }}
                  className="flex items-center justify-between p-3 bg-[#F3E8DC] border border-[#E5D7C8] hover:border-[#C59B56] hover:bg-white cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-18 bg-[#FAF3EB] flex items-center justify-center p-1 border border-[#E5D7C8] shrink-0 overflow-hidden">
                      {perfume.imageUrl ? (
                        <img src={perfume.imageUrl} alt={perfume.name} className="w-full h-full object-contain" />
                      ) : (
                        <LuxuryBottle product={perfume} size="xs" showPedestal={false} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif text-base font-bold text-[#2A0D18] group-hover:text-[#3B1020] transition-colors truncate">
                        {perfume.name}
                      </h4>
                      <p className="text-[11px] text-[#6B4C58] truncate">
                        {perfume.format} · {perfume.scentFamily} · {perfume.longevity}
                      </p>
                      <div className="text-[10px] text-[#C59B56] font-semibold mt-0.5 truncate">
                        {perfume.inspiredBy || perfume.frenchSubtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <span className="font-serif text-sm font-bold text-[#2A0D18] tabular-nums">
                      from {formatPrice(getMinPrice(perfume))}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#C59B56] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))
            ) : (
              <div className="py-4">
                <p className="text-xs uppercase tracking-widest text-[#C59B56] mb-3 font-bold">
                  Signature Bestsellers
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {products.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setIsSearchModalOpen(false);
                        openProductDetail(p.id);
                      }}
                      className="p-3 bg-[#F3E8DC] border border-[#E5D7C8] hover:border-[#C59B56] hover:bg-white cursor-pointer flex items-center gap-3.5 transition-all group"
                    >
                      <div className="w-14 h-18 bg-[#FAF3EB] flex items-center justify-center p-1 border border-[#E5D7C8] shrink-0 overflow-hidden">
                        {p.imageUrl ? (
                          <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain" />
                        ) : (
                          <LuxuryBottle product={p} size="xs" showPedestal={false} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-sm font-bold text-[#2A0D18] group-hover:text-[#3B1020] transition-colors truncate">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-[#C59B56] font-semibold truncate mt-0.5">
                          {p.format}
                        </p>
                        <p className="text-[11px] text-[#6B4C58] font-mono mt-1 tabular-nums">
                          from {formatPrice(getMinPrice(p))}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
