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
    setQuickviewProduct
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
    <div className="group relative flex flex-col bg-white border border-[#E5E5E5] transition-all duration-300 hover:border-[#111111]/40">
      {/* Square Product Bottle Visual Area */}
      <div
        onClick={() => openProductDetail(product.id)}
        className="relative aspect-square w-full bg-[#F7F5F2] flex items-center justify-center p-6 cursor-pointer overflow-hidden"
      >
        {/* Top Badges: Season tag, Gender tag, and Sale pill badge */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 bg-white/95 border border-[#E5E5E5] text-[#111111] text-[10px] font-medium tracking-wide">
              {product.season}
            </span>
            <span className="px-2 py-0.5 bg-[#111111] text-white text-[10px] font-medium tracking-wide">
              {product.gender}
            </span>
          </div>

          {hasSale && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#B91C1C] text-white text-[10px] font-semibold uppercase tracking-wider shrink-0">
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
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 hover:bg-[#111111] text-[#111111] hover:text-white border border-[#E5E5E5] text-[11px] font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center gap-1.5 shadow-sm cursor-pointer z-20 whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quickview</span>
        </button>
      </div>

      {/* Product Details Body */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-white">
        <div className="space-y-2">
          {/* Product Title */}
          <h3
            onClick={() => openProductDetail(product.id)}
            className="font-sans text-sm font-semibold text-[#111111] hover:text-[#666666] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Size Pill */}
          <div>
            <span className="inline-block px-2 py-0.5 bg-[#F7F5F2] border border-[#E5E5E5] text-[#666666] text-[11px] font-medium">
              Size: {product.defaultVolume}
            </span>
          </div>

          {/* Price Row */}
          <div className="flex items-baseline gap-2 pt-0.5">
            {product.priceRangeLabel ? (
              <>
                <span className="font-sans text-sm font-bold text-[#111111] tabular-nums">
                  {product.priceRangeLabel}
                </span>
                <span className="text-xs text-[#666666] line-through tabular-nums">
                  {formatPrice(product.mrp)}
                </span>
              </>
            ) : (
              <>
                <span className="font-sans text-sm font-bold text-[#111111] tabular-nums">
                  {formatPrice(basePrice)}
                </span>
                {hasSale && (
                  <span className="text-xs text-[#666666] line-through tabular-nums">
                    {formatPrice(product.mrp)}
                  </span>
                )}
              </>
            )}
          </div>

          {/* Scent Notes Line Underneath Price */}
          <p className="text-[11px] text-[#666666] font-normal truncate">
            {product.notesLine}
          </p>
        </div>

        {/* Full-Width Action Button */}
        <div className="mt-4">
          <button
            type="button"
            disabled={isSoldOut}
            onClick={handleActionClick}
            className={`w-full py-2.5 px-3 text-xs font-semibold tracking-wider uppercase transition-colors border ${
              isSoldOut
                ? 'bg-[#F7F5F2] text-[#666666] border-[#E5E5E5] cursor-not-allowed'
                : isSelectOptions
                ? 'bg-white hover:bg-[#111111] text-[#111111] hover:text-white border-[#111111] cursor-pointer'
                : 'bg-[#111111] hover:bg-zinc-800 text-white border-[#111111] cursor-pointer'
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
