import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ALL_23_SCENT_NOTES } from '../data/perfumes';
import { ProductFormat, ScentNoteTag } from '../types';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';

export const ShopView: React.FC = () => {
  const {
    products,
    activeCategoryFilter,
    setActiveCategoryFilter,
    activeGenderFilter,
    setActiveGenderFilter,
    activeNoteFilter,
    setActiveNoteFilter,
    formatPrice,
    getProductBasePrice,
  } = useStore();

  const [selectedSeason, setSelectedSeason] = useState<
    'All' | 'Winter, Monsoon' | 'Summer' | 'All-Weather'
  >('All');
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>(
    'featured'
  );
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const collectionTabs: (
    | 'All'
    | ProductFormat
    | 'New Arrivals'
    | 'Aghori Barbershop'
  )[] = [
    'All',
    'Perfume Spray',
    'Private Blends',
    'Perfume Roll-Ons',
    'Solid Perfume',
    'Hair & Body Mist',
    'Elixir Series',
    'Candles',
    'Beard Balm',
    'Discovery Set',
    'Car Perfume',
    'Order Samples',
    'New Arrivals',
    'Aghori Barbershop',
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (activeCategoryFilter !== 'All') {
          if (activeCategoryFilter === 'New Arrivals') {
            if (!p.isNewArrival) return false;
          } else if (activeCategoryFilter === 'Bestsellers') {
            if (!p.isBestseller) return false;
          } else if (activeCategoryFilter === 'Aghori Barbershop') {
            if (
              !p.name.toLowerCase().includes('aghori') &&
              !p.name.toLowerCase().includes('barbershop')
            ) {
              return false;
            }
          } else if (
            p.format !== activeCategoryFilter &&
            p.scentFamily !== activeCategoryFilter
          ) {
            return false;
          }
        }

        if (activeGenderFilter !== 'All' && p.gender !== activeGenderFilter) {
          return false;
        }

        if (activeNoteFilter !== 'All') {
          const matchesTag = p.noteTags?.includes(activeNoteFilter);
          const matchesLine = p.notesLine
            ?.toLowerCase()
            .includes(activeNoteFilter.toLowerCase());
          if (!matchesTag && !matchesLine) return false;
        }

        if (selectedSeason !== 'All' && p.season !== selectedSeason) {
          return false;
        }

        if (getProductBasePrice(p) > maxPrice) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return getProductBasePrice(a) - getProductBasePrice(b);
        if (sortBy === 'price-desc') return getProductBasePrice(b) - getProductBasePrice(a);
        if (sortBy === 'rating') return b.rating - a.rating;
        return Number(b.isFeatured || false) - Number(a.isFeatured || false);
      });
  }, [
    products,
    activeCategoryFilter,
    activeGenderFilter,
    activeNoteFilter,
    selectedSeason,
    maxPrice,
    sortBy,
    getProductBasePrice,
  ]);

  const resetAllFilters = () => {
    setActiveCategoryFilter('All');
    setActiveGenderFilter('All');
    setActiveNoteFilter('All');
    setSelectedSeason('All');
    setMaxPrice(2500);
    setSortBy('featured');
  };

  const hasActiveFilters =
    activeCategoryFilter !== 'All' ||
    activeGenderFilter !== 'All' ||
    activeNoteFilter !== 'All' ||
    selectedSeason !== 'All' ||
    maxPrice < 2500;

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Page Header Banner */}
      <div className="bg-[#F7F5F2] border-b border-[#E5E5E5] py-12 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto text-center space-y-3">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#666666] font-semibold">
            HOUSE OF EM5 • CATALOGUE
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#111111]">
            {activeNoteFilter !== 'All'
              ? `Shop by Note: ${activeNoteFilter}`
              : activeGenderFilter !== 'All'
              ? `${activeGenderFilter}'s Fragrances`
              : activeCategoryFilter === 'All'
              ? 'Shop All Perfumes'
              : activeCategoryFilter}
          </h1>
          <p className="text-sm text-[#666666] max-w-2xl mx-auto">
            Indulge in the enchanting world of perfumes with House of EM5, the best perfume brand in India.
          </p>
        </div>
      </div>

      {/* Horizontal Collection Pills */}
      <div className="border-b border-[#E5E5E5] bg-white sticky top-[64px] lg:top-[72px] z-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {collectionTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveCategoryFilter(tab)}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap border transition-colors cursor-pointer ${
                activeCategoryFilter === tab
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10">
        {/* Top Filter & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E5E5]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden inline-flex items-center gap-2 border border-[#111111] px-3.5 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <span className="text-xs text-[#666666] font-medium">
              Showing <strong className="text-[#111111]">{filteredProducts.length}</strong> products
            </span>

            {activeCategoryFilter !== 'All' && (
              <button
                onClick={() => setActiveCategoryFilter('All')}
                className="inline-flex items-center gap-1.5 bg-[#F7F5F2] border border-[#E5E5E5] px-2.5 py-1 text-xs text-[#111111] cursor-pointer"
              >
                <span>Collection: {activeCategoryFilter}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {activeGenderFilter !== 'All' && (
              <button
                onClick={() => setActiveGenderFilter('All')}
                className="inline-flex items-center gap-1.5 bg-[#F7F5F2] border border-[#E5E5E5] px-2.5 py-1 text-xs text-[#111111] cursor-pointer"
              >
                <span>Gender: {activeGenderFilter}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {activeNoteFilter !== 'All' && (
              <button
                onClick={() => setActiveNoteFilter('All')}
                className="inline-flex items-center gap-1.5 bg-[#F7F5F2] border border-[#E5E5E5] px-2.5 py-1 text-xs text-[#111111] cursor-pointer"
              >
                <span>Note: {activeNoteFilter}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {hasActiveFilters && (
              <button
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 text-xs text-[#B91C1C] font-semibold hover:underline ml-2 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs uppercase tracking-wider text-[#666666]">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar Filters */}
          <aside
            className={`lg:col-span-3 space-y-7 ${
              showMobileFilters ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Gender Filter */}
            <div className="border border-[#E5E5E5] p-5 bg-[#F7F5F2]/50">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#111111] mb-3.5">
                Shop By Gender
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {(['All', 'Men', 'Women', 'Unisex'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setActiveGenderFilter(g)}
                    className={`py-2 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                      activeGenderFilter === g
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
                    }`}
                  >
                    {g === 'All' ? 'All Genders' : g}
                  </button>
                ))}
              </div>
            </div>

            {/* Season Filter */}
            <div className="border border-[#E5E5E5] p-5 bg-[#F7F5F2]/50">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#111111] mb-3.5">
                Season
              </h3>
              <div className="space-y-1.5">
                {(['All', 'All-Weather', 'Winter, Monsoon', 'Summer'] as const).map((season) => (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`w-full text-left px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                      selectedSeason === season
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
                    }`}
                  >
                    {season === 'All' ? 'All Seasons' : season}
                  </button>
                ))}
              </div>
            </div>

            {/* Shop by Notes Filter (All 23 Notes) */}
            <div className="border border-[#E5E5E5] p-5 bg-[#F7F5F2]/50">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
                  Shop by Notes (23)
                </h3>
                {activeNoteFilter !== 'All' && (
                  <button
                    onClick={() => setActiveNoteFilter('All')}
                    className="text-[11px] text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-64 overflow-y-auto pr-1">
                {ALL_23_SCENT_NOTES.map((note) => {
                  const active = activeNoteFilter === note.name;
                  return (
                    <button
                      key={note.name}
                      onClick={() =>
                        setActiveNoteFilter(active ? 'All' : (note.name as ScentNoteTag))
                      }
                      className={`px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
                      }`}
                    >
                      {note.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div className="border border-[#E5E5E5] p-5 bg-[#F7F5F2]/50">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
                  Max Price
                </h3>
                <span className="text-xs font-bold text-[#111111]">
                  {formatPrice(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={200}
                max={2500}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#111111] cursor-pointer"
              />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="border border-[#E5E5E5] bg-[#F7F5F2] p-14 text-center space-y-4">
                <p className="font-serif text-2xl text-[#111111]">
                  No fragrances match your exact filter combination
                </p>
                <p className="text-xs text-[#666666]">
                  Try clearing one of your active note, gender, or collection filters.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="bg-[#111111] text-white px-6 py-3 text-xs uppercase tracking-widest font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
