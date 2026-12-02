import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { LuxuryBottle } from '../components/LuxuryBottle';
import { ProductCard } from '../components/ProductCard';
import {
  ArrowLeft,
  Star,
  Heart,
  ShieldCheck,
  Truck,
  Check,
  Clock,
  Droplets,
  Plus,
  Minus,
} from 'lucide-react';
import { BottleVolume } from '../types';

export const ProductView: React.FC = () => {
  const {
    products,
    selectedProductId,
    setActiveView,
    addToCart,
    toggleWishlist,
    isWishlisted,
    formatPrice,
    getProductBasePrice,
    setIsCheckoutModalOpen,
    setIsAuthModalOpen,
    currentUser,
    navigateToCatalog,
  } = useStore();

  const selectedProduct =
    products.find((p) => p.id === selectedProductId) || products[0];

  const [selectedVolume, setSelectedVolume] = useState<BottleVolume>(
    selectedProduct?.defaultVolume || '50 ml'
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setSelectedVolume(selectedProduct.defaultVolume);
      setQuantity(1);
    }
  }, [selectedProduct]);

  if (!selectedProduct) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-white">
        <p className="text-[#666666] mb-4">No product selected.</p>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-3 bg-[#111111] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  const wishlisted = isWishlisted(selectedProduct.id);
  const isSoldOut =
    selectedProduct.actionType === 'sold-out' || !selectedProduct.inStock;

  const currentPrice =
    selectedProduct.volumePrices[selectedVolume] ??
    getProductBasePrice(selectedProduct);

  const handleAdd = () => {
    if (isSoldOut) return;
    addToCart(selectedProduct, selectedVolume, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    if (isSoldOut) return;
    addToCart(selectedProduct, selectedVolume, quantity);
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      setIsCheckoutModalOpen(true);
    }
  };

  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== selectedProduct.id &&
        (p.format === selectedProduct.format ||
          p.scentFamily === selectedProduct.scentFamily)
    )
    .slice(0, 5);

  const volumeChoices: BottleVolume[] =
    selectedProduct.availableVolumes?.length > 0
      ? selectedProduct.availableVolumes
      : [selectedProduct.defaultVolume];

  return (
    <div className="min-h-screen bg-white text-[#111111] pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8">
        {/* Back Breadcrumb */}
        <button
          onClick={() => setActiveView('shop')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#666666] hover:text-[#111111] transition-colors mb-8 cursor-pointer font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Perfumes</span>
        </button>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bottle Showcase */}
          <div className="lg:col-span-6 bg-[#F7F5F2] border border-[#E5E5E5] p-8 sm:p-14 flex flex-col items-center justify-center relative min-h-[480px]">
            <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
              <span className="bg-white border border-[#E5E5E5] px-2.5 py-1 text-[11px] font-medium text-[#111111]">
                {selectedProduct.season}
              </span>
              <span className="bg-[#111111] text-white px-2.5 py-1 text-[11px] font-medium">
                {selectedProduct.gender}
              </span>
            </div>

            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="bg-[#B91C1C] text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full">
                Sale
              </span>
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className="w-9 h-9 bg-white border border-[#E5E5E5] flex items-center justify-center text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                aria-label="Toggle Wishlist"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : ''
                  }`}
                />
              </button>
            </div>

            <div className="w-64 h-80 sm:w-72 sm:h-96 flex items-center justify-center my-6">
              {selectedProduct.imageUrl ? (
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="max-h-80 max-w-full object-contain drop-shadow-xl"
                />
              ) : (
                <LuxuryBottle
                  product={selectedProduct}
                  volume={selectedVolume}
                  size="lg"
                />
              )}
            </div>

            <div className="w-full pt-6 border-t border-[#E5E5E5] flex items-center justify-between text-xs text-[#666666]">
              <span>Collection: {selectedProduct.format}</span>
              <span>Concentration: {selectedProduct.concentration}</span>
              <span>Family: {selectedProduct.scentFamily}</span>
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2 border-b border-[#E5E5E5] pb-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#666666] font-semibold">
                HOUSE OF EM5 • {selectedProduct.format.toUpperCase()}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
                {selectedProduct.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(selectedProduct.rating)
                          ? 'fill-amber-500'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#666666]">
                  {selectedProduct.rating} ({selectedProduct.reviewsCount} Verified Reviews)
                </span>
              </div>
            </div>

            {/* Pricing Row */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-[#111111]">
                {formatPrice(currentPrice)}
              </span>
              {selectedProduct.mrp > currentPrice && (
                <span className="text-base text-[#666666] line-through">
                  {formatPrice(selectedProduct.mrp)}
                </span>
              )}
              <span className="bg-[#B91C1C] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                Sale
              </span>
            </div>

            {/* Key Notes Line */}
            <div className="bg-[#F7F5F2] border border-[#E5E5E5] p-4 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666] font-semibold">
                Key Fragrance Profile
              </p>
              <p className="text-sm font-semibold text-[#111111]">
                {selectedProduct.notesLine}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProduct.noteTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => navigateToCatalog({ note: tag })}
                    className="text-[11px] bg-white border border-[#E5E5E5] hover:border-[#111111] px-2.5 py-0.5 text-[#111111] cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-[#666666] leading-relaxed">
              {selectedProduct.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#111111]">
                Size: <span className="font-normal text-[#666666]">{selectedVolume}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {volumeChoices.map((vol) => {
                  const volPrice =
                    selectedProduct.volumePrices[vol] ??
                    getProductBasePrice(selectedProduct);
                  return (
                    <button
                      key={vol}
                      onClick={() => setSelectedVolume(vol)}
                      className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        selectedVolume === vol
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-[#E5E5E5] hover:border-[#111111]'
                      }`}
                    >
                      {vol} — {formatPrice(volPrice)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart / Buy Now */}
            <div className="space-y-3 pt-2">
              <div className="flex items-stretch gap-3">
                {/* - / + Quantity Selector */}
                <div className="flex items-center border border-[#111111] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-12 flex items-center justify-center text-[#111111] hover:bg-[#F7F5F2] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-11 text-center text-sm font-bold text-[#111111]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-11 h-12 flex items-center justify-center text-[#111111] hover:bg-[#F7F5F2] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={handleAdd}
                  className={`flex-1 h-12 text-xs uppercase tracking-[0.2em] font-bold transition-colors flex items-center justify-center gap-2 ${
                    isSoldOut
                      ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                      : addedFeedback
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#111111] text-white hover:bg-[#2A2A2A] cursor-pointer'
                  }`}
                >
                  {isSoldOut ? (
                    '+ Sold Out'
                  ) : addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    '+ Add to Cart'
                  )}
                </button>
              </div>

              {!isSoldOut && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full h-12 border border-[#111111] bg-[#F7F5F2] hover:bg-[#111111] hover:text-white text-[#111111] text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
                >
                  Buy It Now
                </button>
              )}
            </div>

            {/* Olfactory Pyramid */}
            <div className="border-t border-[#E5E5E5] pt-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
                Olfactory Architecture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="border border-[#E5E5E5] p-3.5 bg-[#F7F5F2]/60">
                  <span className="text-[10px] uppercase tracking-widest text-[#666666] block mb-1">
                    Top Notes
                  </span>
                  <p className="text-xs font-semibold text-[#111111]">
                    {selectedProduct.notes.top.join(', ')}
                  </p>
                </div>
                <div className="border border-[#E5E5E5] p-3.5 bg-[#F7F5F2]/60">
                  <span className="text-[10px] uppercase tracking-widest text-[#666666] block mb-1">
                    Heart Notes
                  </span>
                  <p className="text-xs font-semibold text-[#111111]">
                    {selectedProduct.notes.heart.join(', ')}
                  </p>
                </div>
                <div className="border border-[#E5E5E5] p-3.5 bg-[#F7F5F2]/60">
                  <span className="text-[10px] uppercase tracking-widest text-[#666666] block mb-1">
                    Base Notes
                  </span>
                  <p className="text-xs font-semibold text-[#111111]">
                    {selectedProduct.notes.base.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Trust & Performance Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="border border-[#E5E5E5] p-3 text-center">
                <Clock className="w-4 h-4 mx-auto mb-1 text-[#111111]" />
                <p className="text-[11px] font-bold text-[#111111]">
                  {selectedProduct.longevity}
                </p>
                <p className="text-[10px] text-[#666666]">Longevity</p>
              </div>
              <div className="border border-[#E5E5E5] p-3 text-center">
                <Droplets className="w-4 h-4 mx-auto mb-1 text-[#111111]" />
                <p className="text-[11px] font-bold text-[#111111]">
                  {selectedProduct.projection}
                </p>
                <p className="text-[10px] text-[#666666]">Projection</p>
              </div>
              <div className="border border-[#E5E5E5] p-3 text-center">
                <Truck className="w-4 h-4 mx-auto mb-1 text-[#111111]" />
                <p className="text-[11px] font-bold text-[#111111]">Free Shipping</p>
                <p className="text-[10px] text-[#666666]">Above Rs. 999</p>
              </div>
              <div className="border border-[#E5E5E5] p-3 text-center">
                <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#111111]" />
                <p className="text-[11px] font-bold text-[#111111]">IFRA Certified</p>
                <p className="text-[10px] text-[#666666]">Cruelty-Free</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#E5E5E5]">
            <h2 className="font-serif text-3xl text-[#111111] text-center mb-10">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
