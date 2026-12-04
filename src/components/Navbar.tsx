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
  ChevronRight,
  LogOut,
  Package
} from 'lucide-react';
import { ProductFormat } from '../types';

const DEFAULT_ANNOUNCEMENT_MESSAGES = [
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
    activeView,
    setActiveView,
    cartCount,
    setIsCartDrawerOpen,
    setIsSearchModalOpen,
    setIsAuthModalOpen,
    currentUser,
    logoutUser,
    navigateToCatalog,
    brandConfig
  } = useStore();

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  const announcementMessages =
    brandConfig.announcementMessages && brandConfig.announcementMessages.length > 0
      ? brandConfig.announcementMessages
      : DEFAULT_ANNOUNCEMENT_MESSAGES;

  // Rotate top announcement bar every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % announcementMessages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [announcementMessages.length]);

  const handleAccountClick = () => {
    if (currentUser) {
      setActiveView('account');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleSignOut = () => {
    setAccountDropdownOpen(false);
    setMobileMenuOpen(false);
    logoutUser();
    if (activeView === 'account') {
      setActiveView('home');
    }
  };

  const showLogoImage =
    Boolean(brandConfig.logoUrl) &&
    (brandConfig.logoDisplayMode === 'logo-only' ||
      brandConfig.logoDisplayMode === 'logo-and-text');

  const showBrandText =
    !brandConfig.logoUrl ||
    brandConfig.logoDisplayMode === 'text-only' ||
    brandConfig.logoDisplayMode === 'logo-and-text';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF3EB] text-[#2A0D18] border-b border-[#E5D7C8]">
      {/* 1. Top Rotating Announcement Bar — Brushed Gold (#C59B56) background with Deep Plum-Charcoal (#2A0D18) text */}
      <div className="bg-[#C59B56] hover:bg-[#B08642] text-[#2A0D18] py-2 px-4 text-center text-[11px] sm:text-xs tracking-[0.14em] uppercase font-semibold flex items-center justify-center gap-4 transition-colors">
        <button
          onClick={() =>
            setAnnouncementIdx(
              (prev) => (prev - 1 + announcementMessages.length) % announcementMessages.length
            )
          }
          aria-label="Previous offer"
          className="text-[#2A0D18]/80 hover:text-[#2A0D18] transition-colors p-0.5 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <span className="min-w-[260px] sm:min-w-[390px] truncate transition-all duration-300">
          {announcementMessages[announcementIdx % announcementMessages.length]}
        </span>

        <button
          onClick={() =>
            setAnnouncementIdx((prev) => (prev + 1) % announcementMessages.length)
          }
          aria-label="Next offer"
          className="text-[#2A0D18]/80 hover:text-[#2A0D18] transition-colors p-0.5 cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2. Sticky Main Header & Navigation Bar — Warm Champagne (#FAF3EB) with Deep Plum-Charcoal (#2A0D18) typography */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left Navigation Links (Desktop) */}
        <div className="flex items-center gap-4 xl:gap-6 flex-1">
          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2 -ml-2 text-[#2A0D18] hover:text-[#C59B56] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden xl:flex items-center gap-5 text-[12px] tracking-[0.06em] font-semibold text-[#2A0D18]">
            <button
              onClick={() => navigateToCatalog({ category: 'All', gender: 'All', note: 'All' })}
              className={`hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-2 border-b-2 ${
                activeView === 'shop' ? 'border-[#C59B56] text-[#3B1020]' : 'border-transparent'
              }`}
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
                className="flex items-center gap-1 hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-2"
              >
                <span>Shop By Gender</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#C59B56]" />
              </button>

              {genderDropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-44 z-50">
                  <div className="bg-[#FAF3EB] border border-[#E5D7C8] shadow-lg py-1.5">
                    <button
                      onClick={() => {
                        setGenderDropdownOpen(false);
                        navigateToCatalog({ gender: 'Women' });
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-[#2A0D18] hover:bg-[#F3E8DC] hover:text-[#3B1020] transition-colors cursor-pointer font-medium"
                    >
                      Women&apos;s
                    </button>
                    <button
                      onClick={() => {
                        setGenderDropdownOpen(false);
                        navigateToCatalog({ gender: 'Men' });
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-[#2A0D18] hover:bg-[#F3E8DC] hover:text-[#3B1020] transition-colors cursor-pointer font-medium"
                    >
                      Men&apos;s
                    </button>
                    <button
                      onClick={() => {
                        setGenderDropdownOpen(false);
                        navigateToCatalog({ gender: 'Unisex' });
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-[#2A0D18] hover:bg-[#F3E8DC] hover:text-[#3B1020] transition-colors cursor-pointer font-medium"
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
                className="flex items-center gap-1 hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-2"
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#C59B56]" />
              </button>

              {collectionsDropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-52 z-50">
                  <div className="bg-[#FAF3EB] border border-[#E5D7C8] shadow-lg py-1.5 max-h-96 overflow-y-auto">
                    {COLLECTIONS_DROPDOWN.map((col) => (
                      <button
                        key={col}
                        onClick={() => {
                          setCollectionsDropdownOpen(false);
                          navigateToCatalog({ category: col });
                        }}
                        className="block w-full text-left px-4 py-2 text-xs text-[#2A0D18] hover:bg-[#F3E8DC] hover:text-[#3B1020] transition-colors cursor-pointer font-medium"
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
              className="hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              Private Blends
            </button>

            <button
              onClick={() => navigateToCatalog({ category: 'New Arrivals' })}
              className="hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              New Arrivals
            </button>

            <button
              onClick={() => navigateToCatalog({ category: 'Order Samples' })}
              className="hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-2"
            >
              Order Samples
            </button>
          </nav>
        </div>

        {/* Center Brand Wordmark & Custom Logo */}
        <div className="shrink-0 text-center">
          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus:outline-none cursor-pointer group inline-flex items-center justify-center gap-2.5"
          >
            {showLogoImage && (
              <img
                src={brandConfig.logoUrl}
                alt={brandConfig.brandName}
                style={{ height: `${brandConfig.logoHeightPx || 36}px` }}
                className="w-auto object-contain max-w-[160px]"
              />
            )}
            {showBrandText && (
              <span className="font-sans text-xl sm:text-2xl font-bold tracking-[0.26em] text-[#3B1020] group-hover:text-[#C59B56] transition-colors uppercase whitespace-nowrap">
                {brandConfig.brandName || 'DAL AL AREEJ'}
              </span>
            )}
          </button>
        </div>

        {/* Right Utility Icons */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 flex-1">
          <button
            onClick={() => setIsSearchModalOpen(true)}
            aria-label="Search"
            className="p-2 text-[#2A0D18] hover:text-[#3B1020] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Search className="w-5 h-5 stroke-[1.6]" />
          </button>

          {/* User Account Trigger / Dropdown with Sign Out */}
          {currentUser ? (
            <div
              className="relative"
              onMouseEnter={() => setAccountDropdownOpen(true)}
              onMouseLeave={() => setAccountDropdownOpen(false)}
            >
              <button
                onClick={handleAccountClick}
                className={`flex items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer py-1.5 px-2 border-b-2 ${
                  activeView === 'account'
                    ? 'border-[#C59B56] text-[#3B1020]'
                    : 'border-transparent text-[#2A0D18] hover:text-[#3B1020]'
                }`}
              >
                <User className="w-4 h-4 stroke-[1.7]" />
                <span className="hidden sm:inline">{currentUser.name.split(' ')[0]}</span>
                <ChevronDown className="w-3 h-3 hidden sm:inline text-[#6B4C58]" />
              </button>

              {accountDropdownOpen && (
                <div className="absolute right-0 top-full pt-1 w-56 z-50">
                  <div className="bg-[#FAF3EB] border border-[#E5D7C8] shadow-lg py-2">
                    <div className="px-4 py-2 border-b border-[#E5D7C8] bg-[#F3E8DC]">
                      <p className="text-xs font-bold text-[#2A0D18] truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-[11px] text-[#6B4C58] truncate">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        setActiveView('account');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#2A0D18] hover:bg-[#F3E8DC] transition-colors flex items-center gap-2.5 cursor-pointer font-medium"
                    >
                      <Package className="w-3.5 h-3.5 text-[#C59B56]" />
                      <span>My Account &amp; Orders</span>
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#3B1020] hover:bg-[#3B1020] hover:text-[#FAF3EB] transition-colors flex items-center gap-2.5 border-t border-[#E5D7C8] cursor-pointer font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleAccountClick}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#2A0D18] hover:text-[#3B1020] transition-colors whitespace-nowrap cursor-pointer py-1.5 px-2"
            >
              <User className="w-4 h-4 stroke-[1.7]" />
              <span className="hidden sm:inline">Login / Sign Up</span>
            </button>
          )}

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label="Shopping Bag"
            className="relative p-2 text-[#2A0D18] hover:text-[#3B1020] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
            {/* Deep Burgundy (#3B1020) cart counter badge with Warm Champagne (#FAF3EB) text */}
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#3B1020] text-[#FAF3EB] text-[11px] font-bold tabular-nums shadow-xs">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#FAF3EB] border-t border-[#E5D7C8] px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-2.5 text-sm font-medium text-[#2A0D18]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'All' });
              }}
              className="text-left py-1.5 border-b border-[#E5D7C8] hover:text-[#3B1020]"
            >
              Shop All Perfumes
            </button>

            <div className="py-1.5 border-b border-[#E5D7C8]">
              <span className="text-xs uppercase tracking-wider text-[#6B4C58] font-semibold block mb-2">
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
                    className="px-3 py-1.5 bg-[#F3E8DC] hover:bg-[#3B1020] hover:text-[#FAF3EB] border border-[#E5D7C8] text-[#2A0D18] text-xs font-semibold transition-colors"
                  >
                    {g === 'Women' ? "Women's" : g === 'Men' ? "Men's" : 'Unisex'}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-1.5 border-b border-[#E5D7C8]">
              <span className="text-xs uppercase tracking-wider text-[#6B4C58] font-semibold block mb-2">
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
                    className="text-left py-1 text-[#2A0D18] hover:text-[#3B1020]"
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
              className="text-left py-1.5 border-b border-[#E5D7C8] hover:text-[#3B1020]"
            >
              Private Blends
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'New Arrivals' });
              }}
              className="text-left py-1.5 border-b border-[#E5D7C8] hover:text-[#3B1020]"
            >
              New Arrivals
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToCatalog({ category: 'Order Samples' });
              }}
              className="text-left py-1.5 border-b border-[#E5D7C8] hover:text-[#3B1020]"
            >
              Order Samples
            </button>

            <div className="pt-1 flex items-center justify-between">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleAccountClick();
                }}
                className="text-left py-1.5 text-[#2A0D18] hover:text-[#3B1020] font-bold"
              >
                {currentUser ? `Account (${currentUser.name})` : 'Login / Sign Up'}
              </button>

              {currentUser && (
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
