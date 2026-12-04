import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { LuxuryBottle } from './LuxuryBottle';
import { Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    openProductDetail,
    formatPrice,
    getProductBasePrice,
    addToCart,
    setQuickviewProduct,
    brandConfig
  } = useStore();

  const basePrice = getProductBasePrice(product);
  const isSoldOut = !product.inStock || product.actionType === 'sold-out';
  const isSelectOptions = product.actionType === 'select-options';
  const hasSale = product.mrp > basePrice;

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSoldOut) return;
    if (isSelectOptions) {
      setQuickviewProduct(product);
    } else {
      addToCart(product, product.defaultVolume, 1);
    }
  };

  return (
    <div className="group relative flex flex-col bg-[#F3E8DC] border border-[#E5D7C8] transition-all duration-300 hover:border-[#C59B56] hover:shadow-md">
      {/* Top Card Header Bar: #2A0D18 brand title and #C59B56 EXPLORE -> link */}
      <div
        onClick={() => openProductDetail(product.id)}
        className="px-4 pt-3 pb-1 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] cursor-pointer"
      >
        <span className="font-bold text-[#2A0D18]">
          {brandConfig.brandName || 'DAL AL AREEJ'}
        </span>
        <span className="font-bold text-[#C59B56] group-hover:translate-x-0.5 transition-transform">
          EXPLORE →
        </span>
      </div>

      {/* Square Product Bottle Visual Area — Soft Champagne (#F3E8DC) with Warm Champagne (#FAF3EB) stage */}
      <div
        onClick={() => openProductDetail(product.id)}
        className="relative aspect-square w-full bg-[#FAF3EB]/75 group-hover:bg-[#FAF3EB] transition-colors flex items-center justify-center p-6 cursor-pointer overflow-hidden border-y border-[#E5D7C8]"
      >
        {/* Top Badges: Season tag, Gender tag, and Sale pill badge */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 bg-[#FAF3EB] border border-[#E5D7C8] text-[#2A0D18] text-[10px] font-semibold tracking-wide">
              {product.season}
            </span>
            <span className="px-2 py-0.5 bg-[#F3E8DC] border border-[#E5D7C8] text-[#2A0D18] text-[10px] font-bold tracking-wide">
              {product.gender}
            </span>
          </div>

          {hasSale && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#C59B56] text-[#2A0D18] text-[10px] font-bold uppercase tracking-wider shrink-0 shadow-xs">
              Sale
            </span>
          )}
        </div>

        {/* Bottle / Vessel Render */}
        <div className="transition-transform duration-500 group-hover:scale-105 flex items-center justify-center h-full w-full overflow-hidden pt-4">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="max-h-52 max-w-full object-contain drop-shadow-md"
            />
          ) : (
            <LuxuryBottle
              product={product}
              size="md"
              volume={product.defaultVolume}
              showPedestal={true}
            />
          )}
        </div>

        {/* Hover Quickview Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setQuickviewProduct(product);
          }}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#FAF3EB] hover:bg-[#3B1020] text-[#2A0D18] hover:text-[#FAF3EB] border border-[#E5D7C8] hover:border-[#3B1020] text-[11px] font-semibold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center gap-1.5 shadow-sm cursor-pointer z-20 whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quickview</span>
        </button>
      </div>

      {/* Product Details Body — Soft Champagne (#F3E8DC) */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-[#F3E8DC]">
        <div className="space-y-2">
          {/* Product Title */}
          <h3
            onClick={() => openProductDetail(product.id)}
            className="font-sans text-sm font-bold text-[#2A0D18] hover:text-[#3B1020] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Size Pill & Explore Link */}
          <div className="flex items-center justify-between">
            <span className="inline-block px-2 py-0.5 bg-[#FAF3EB] border border-[#E5D7C8] text-[#2A0D18] text-[11px] font-semibold">
              Size: {product.defaultVolume}
            </span>
            <button
              type="button"
              onClick={() => openProductDetail(product.id)}
              className="text-[10px] font-bold uppercase tracking-wider text-[#C59B56] hover:underline cursor-pointer"
            >
              EXPLORE →
            </button>
          </div>

          {/* Price Row */}
          <div className="flex items-baseline gap-2 pt-0.5">
            {product.priceRangeLabel ? (
              <>
                <span className="font-sans text-sm font-bold text-[#2A0D18] tabular-nums">
                  {product.priceRangeLabel}
                </span>
                <span className="text-xs text-[#6B4C58]/80 line-through tabular-nums">
                  {formatPrice(product.mrp)}
                </span>
              </>
            ) : (
              <>
                <span className="font-sans text-sm font-bold text-[#2A0D18] tabular-nums">
                  {formatPrice(basePrice)}
                </span>
                {hasSale && (
                  <span className="text-xs text-[#6B4C58]/80 line-through tabular-nums">
                    {formatPrice(product.mrp)}
                  </span>
                )}
              </>
            )}
          </div>

          {/* Scent Notes Line Underneath Price */}
          <p className="text-[11px] text-[#6B4C58] font-medium truncate">
            {product.notesLine}
          </p>
        </div>

        {/* Full-Width Action Button — Deep Burgundy (#3B1020) primary CTA with #FAF3EB text */}
        <div className="mt-4">
          <button
            type="button"
            disabled={isSoldOut}
            onClick={handleActionClick}
            className={`w-full py-2.5 px-3 text-xs font-bold tracking-wider uppercase transition-colors border ${
              isSoldOut
                ? 'bg-[#FAF3EB] text-[#6B4C58]/60 border-[#E5D7C8] cursor-not-allowed'
                : isSelectOptions
                ? 'bg-[#FAF3EB] hover:bg-[#3B1020] text-[#2A0D18] hover:text-[#FAF3EB] border-[#3B1020] cursor-pointer'
                : 'bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] border-[#3B1020] cursor-pointer'
            }`}
          >
            {isSoldOut
              ? '+ Sold Out'
              : isSelectOptions
              ? 'Select Options'
              : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};
