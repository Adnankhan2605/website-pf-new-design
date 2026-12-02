import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ProductFormat } from '../types';

const ANNOUNCEMENT_MESSAGES = [
  'Free Shipping above 999 INR',
  'FLAT 10% OFF On Orders above 1499 INR',
  'FLAT 20% OFF On Orders above 2499 INR (Automatically Applied)',
  'COD Eligible Above 999 INR'
];

const COLLECTIONS_DROPDOWN: ProductFormat[] = [
  'Perfume Spray',
  'Private Blends',
  'Perfume Roll-Ons',
  'Solid Perfume',
  'Hair & Body Mist',
  'Elixir Series',
  'Candles',
  'Beard Balm',
  'Discovery Set',
  'Car Perfume'
];

export const Navbar: React.FC = () => {
  const {
    setActiveView,
    cartCount,
    setIsCartDrawerOpen,
    setIsSearchModalOpen,
    setIsAuthModalOpen,
    currentUser,
    navigateToCatalog
  } = useStore();

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);

  // Rotate top announcement bar every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleAccountClick = () => {
    if (currentUser) {
      setActiveView('account');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white text-[#111111] border-b border-[#E5E5E5]">
      {/* 1. Top Rotating Announcement Bar */}
      <div className="bg-[#111111] text-white py-2 px-4 text-center text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium flex items-center justify-center gap-4">
        <button
          onClick={() =>
            setAnnouncementIdx(
              (prev) => (prev - 1 + ANNOUNCEMENT_MESSAGES.length) % ANNOUNCEMENT_MESSAGES.length
            )
          }
          aria-label="Previous offer"
          className="text-zinc-400 hover:text-white transition-colors p-0.5 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <span className="min-w-[260px] sm:min-w-[390px] truncate transition-all duration-300">
          {ANNOUNCEMENT_MESSAGES[announcementIdx]}
        </span>

        <button
          onClick={() =>
            setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length)
          }
          aria-label="Next offer"
          className="text-zinc-400 hover:text-white transition-colors p-0.5 cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2. Sticky Main Header & Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left Navigation Links (Desktop) */}
        <div className="flex items-center gap-4 xl:gap-6 flex-1">
          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2 -ml-2 text-[#111111] hover:text-[#666666] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden xl:flex items-center gap-5 text-[12px] tracking-[0.06em] font-medium text-[#111111]">
            <button
              onClick={() => navigateToCatalog({ category: 'All', gender: 'All', note: 'All' })}
              className="hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              Shop All Perfumes
            </button>

            {/* Shop By Gender Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGenderDropdownOpen(true)}
              onMouseLeave={() => setGenderDropdownOpen(false)}
            >
              <button
                onClick={() => setGenderDropdownOpen(!genderDropdownOpen)}
                className="flex items-center gap-1 hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-2"
              >
                <span>Shop By Gender</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {genderDropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-44 z-50">
                  <div className="bg-white border border-[#E5E5E5] shadow-lg py-1.5">
                    <button
                      onClick={() => {
                        setGenderDropdownOpen(false);
                        navigateToCatalog({ gender: 'Women' });
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-[#111111] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                    >
                      Women&apos;s
                    </button>
                    <button
                      onClick={() => {
                        setGenderDropdownOpen(false);
                        navigateToCatalog({ gender: 'Men' });
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-[#111111] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                    >
                      Men&apos;s
                    </button>
                    <button
                      onClick={() => {
                        setGenderDropdownOpen(false);
                        navigateToCatalog({ gender: 'Unisex' });
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-[#111111] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                    >
                      Unisex
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Collections Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsDropdownOpen(true)}
              onMouseLeave={() => setCollectionsDropdownOpen(false)}
            >
              <button
                onClick={() => setCollectionsDropdownOpen(!collectionsDropdownOpen)}
                className="flex items-center gap-1 hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-2"
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {collectionsDropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-52 z-50">
                  <div className="bg-white border border-[#E5E5E5] shadow-lg py-1.5 max-h-96 overflow-y-auto">
                    {COLLECTIONS_DROPDOWN.map((col) => (
                      <button
                        key={col}
                        onClick={() => {
                          setCollectionsDropdownOpen(false);
                          navigateToCatalog({ category: col });
                        }}
                        className="block w-full text-left px-4 py-2 text-xs text-[#111111] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateToCatalog({ category: 'Private Blends' })}
              className="hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              Private Blends
            </button>

            <button
              onClick={() => navigateToCatalog({ category: 'New Arrivals' })}
              className="hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              New Arrivals
            </button>

            <button
              onClick={() => navigateToCatalog({ category: 'Order Samples' })}
              className="hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              Order Samples
            </button>
          </nav>
        </div>

        {/* Center Brand Wordmark */}
        <div className="shrink-0 text-center">
          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus:outline-none cursor-pointer group"
          >
            <span className="font-sans text-xl sm:text-2xl font-bold tracking-[0.26em] text-[#111111] uppercase whitespace-nowrap">
              HOUSE OF EM5
            </span>
          </button>
        </div>

        {/* Right Utility Icons */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 flex-1">
          <button
            onClick={() => setIsSearchModalOpen(true)}
            aria-label="Search"
            className="p-2 text-[#111111] hover:text-[#666666] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Search className="w-5 h-5 stroke-[1.6]" />
          </button>

          <button
            onClick={handleAccountClick}
            className="flex items-center gap-1.5 text-xs font-medium text-[#111111] hover:text-[#666666] transition-colors whitespace-nowrap cursor-pointer py-1.5 px-2"
          >
            <User className="w-4 h-4 stroke-[1.7]" />
            <span className="hidden sm:inline">
              {currentUser ? currentUser.name.split(' ')[0] : 'Login / Sign Up'}
            </span>
          </button>

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label="Shopping Bag"
            className="relative p-2 text-[#111111] hover:text-[#666666] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#111111] text-white text-[11px] font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E5E5E5] px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-2.5 text-sm font-medium text-[#111111]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'All' });
              }}
              className="text-left py-1.5 border-b border-zinc-100"
            >
              Shop All Perfumes
            </button>

            <div className="py-1.5 border-b border-zinc-100">
              <span className="text-xs uppercase tracking-wider text-[#666666] block mb-2">
                Shop By Gender
              </span>
              <div className="flex gap-3">
                {(['Women', 'Men', 'Unisex'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigateToCatalog({ gender: g });
                    }}
                    className="px-3 py-1.5 bg-[#F7F5F2] border border-[#E5E5E5] text-xs"
                  >
                    {g === 'Women' ? "Women's" : g === 'Men' ? "Men's" : 'Unisex'}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-1.5 border-b border-zinc-100">
              <span className="text-xs uppercase tracking-wider text-[#666666] block mb-2">
                Collections
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {COLLECTIONS_DROPDOWN.map((col) => (
                  <button
                    key={col}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigateToCatalog({ category: col });
                    }}
                    className="text-left py-1 text-[#111111] hover:text-[#666666]"
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'Private Blends' });
              }}
              className="text-left py-1.5 border-b border-zinc-100"
            >
              Private Blends
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'New Arrivals' });
              }}
              className="text-left py-1.5 border-b border-zinc-100"
            >
              New Arrivals
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'Order Samples' });
              }}
              className="text-left py-1.5 border-b border-zinc-100"
            >
              Order Samples
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleAccountClick();
              }}
              className="text-left py-1.5 text-[#111111] font-semibold"
            >
              {currentUser ? `Account (${currentUser.name})` : 'Login / Sign Up'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
