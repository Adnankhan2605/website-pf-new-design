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
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in"
      />

      <div className="flex min-h-screen items-start justify-center pt-16 sm:pt-24 px-4 pb-10">
        <div className="relative w-full max-w-2xl bg-[#111111] text-[#FAFAFA] shadow-2xl border border-[#C59B4E]/40 p-6 sm:p-8 animate-in slide-in-from-top-4">
          {/* Close button */}
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Search Input */}
          <div className="border-b border-[#C59B4E]/30 pb-4 pr-10">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-[#C59B4E] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search perfumes, notes, solid balms, or inspirations..."
                className="w-full bg-transparent text-lg sm:text-xl font-serif placeholder-zinc-500 text-white focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-zinc-400 hover:text-white text-xs uppercase cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick Search Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-zinc-400 font-light">Trending:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 bg-[#18181B] border border-zinc-800 hover:border-[#C59B4E]/50 text-zinc-300 hover:text-[#E6C674] text-[11px] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Search Results */}
          <div className="mt-6 max-h-[60vh] overflow-y-auto space-y-3 pr-2">
            {cleanQuery && matchingProducts.length === 0 ? (
              <div className="py-12 text-center text-zinc-400">
                <p className="font-serif text-lg text-zinc-300">No scents found matching &quot;{query}&quot;</p>
                <p className="text-xs text-zinc-400 mt-1 font-light">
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
                  className="flex items-center justify-between p-3 bg-[#18181B] border border-zinc-800 hover:border-[#C59B4E]/60 cursor-pointer transition-all group rounded-sm overflow-hidden"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-18 bg-[#111111] flex items-center justify-center p-1 border border-zinc-800 rounded shrink-0 overflow-hidden">
                      {perfume.imageUrl ? (
                        <img src={perfume.imageUrl} alt={perfume.name} className="w-full h-full object-contain" />
                      ) : (
                        <LuxuryBottle product={perfume} size="xs" showPedestal={false} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif text-base text-white group-hover:text-[#E6C674] transition-colors truncate">
                        {perfume.name}
                      </h4>
                      <p className="text-[11px] text-zinc-400 font-light truncate">
                        {perfume.format} · {perfume.scentFamily} · {perfume.longevity}
                      </p>
                      <div className="text-[10px] text-[#C59B4E] mt-0.5 truncate">
                        {perfume.inspiredBy || perfume.frenchSubtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <span className="font-serif text-sm text-[#E6C674] tabular-nums">
                      from {formatPrice(getMinPrice(perfume))}
                    </span>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#C59B4E] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))
            ) : (
              <div className="py-4">
                <p className="text-xs uppercase tracking-widest text-[#C59B4E] mb-3 font-semibold">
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
                      className="p-3 bg-[#18181B] border border-zinc-800 hover:border-[#C59B4E]/60 cursor-pointer flex items-center gap-3.5 transition-all group rounded-sm overflow-hidden"
                    >
                      <div className="w-14 h-18 bg-[#111111] flex items-center justify-center p-1 border border-zinc-800 rounded shrink-0 overflow-hidden">
                        {p.imageUrl ? (
                          <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain" />
                        ) : (
                          <LuxuryBottle product={p} size="xs" showPedestal={false} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-sm font-semibold text-white group-hover:text-[#E6C674] transition-colors truncate">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-[#C59B4E] font-light truncate mt-0.5">
                          {p.format}
                        </p>
                        <p className="text-[11px] text-zinc-400 font-mono mt-1 tabular-nums">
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
