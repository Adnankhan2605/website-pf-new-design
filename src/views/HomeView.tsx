import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { LuxuryBottle } from '../components/LuxuryBottle';
import { ALL_23_SCENT_NOTES } from '../data/perfumes';
import { ProductFormat, ScentNoteTag } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const { products, navigateToCatalog, openProductDetail, brandConfig } = useStore();
  const [heroSlide, setHeroSlide] = useState(0);
  const categorySliderRef = useRef<HTMLDivElement | null>(null);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 15);

  const heroSlides = [
    {
      id: 'car-perfume',
      eyebrow: 'AUTOMOTIVE & PERSONAL AMBIENCE',
      title: 'Car Perfume & Luxury Mist',
      subtitle:
        'Transform your daily drive and personal rituals with natural beechwood cabin diffusers and featherlight botanical hair & body mists.',
      ctaText: 'SHOP CAR PERFUME',
      onCta: () => navigateToCatalog({ category: 'Car Perfume' }),
      showcaseProducts: products
        .filter((p) => p.format === 'Car Perfume' || p.format === 'Hair & Body Mist')
        .slice(0, 2),
    },
    {
      id: 'private-blends',
      eyebrow: `${(brandConfig.brandName || 'DAL AL AREEJ').toUpperCase()} • LUXURY EXTRAIT COLLECTION`,
      title: 'Private Blends',
      subtitle:
        'Rare oud, opulent patchouli, and golden amber crafted at 30% Extrait de Parfum concentration for extraordinary projection and longevity.',
      ctaText: 'SHOP PRIVATE BLENDS',
      onCta: () => navigateToCatalog({ category: 'Private Blends' }),
      showcaseProducts: products.filter((p) => p.format === 'Private Blends').slice(0, 2),
    },
    {
      id: 'signature-edp',
      eyebrow: 'OVER 100+ SIGNATURE CREATIONS',
      title: 'Signature Eau De Parfum Collection',
      subtitle:
        'High-projection 50 ml & 15 ml Eau De Parfum sprays crafted for the modern Indian climate. IFRA-certified oils, zero phthalates, cruelty-free.',
      ctaText: 'SHOP ALL',
      onCta: () => navigateToCatalog({ category: 'All' }),
      showcaseProducts: products.filter((p) => p.format === 'Perfume Spray').slice(0, 2),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const collectionCategories: {
    name: ProductFormat;
    subtitle: string;
  }[] = [
    { name: 'Perfume Spray', subtitle: '50 ml & 15 ml EDP' },
    { name: 'Solid Perfume', subtitle: '12 g Pocket Tin' },
    { name: 'Candles', subtitle: 'Luxury Soy Wax' },
    { name: 'Hair & Body Mist', subtitle: 'Botanical Hydration' },
    { name: 'Beard Balm', subtitle: 'Conditioning Tin' },
    { name: 'Elixir Series', subtitle: '40% Pure Extrait' },
    { name: 'Perfume Roll-Ons', subtitle: '15 ml Pure Attar' },
    { name: 'Discovery Set', subtitle: 'Curated Gift Coffrets' },
    { name: 'Car Perfume', subtitle: 'Hanging Diffuser' },
  ];

  const scrollCollections = (dir: 'left' | 'right') => {
    if (!categorySliderRef.current) return;
    const scrollAmount = 320;
    categorySliderRef.current.scrollBy({
      left: dir === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const currentHero = heroSlides[heroSlide];

  const symphonyDescription = (
    brandConfig.description ||
    'Indulge in the enchanting world of perfumes with Dal Al Areej, the best perfume brand in India. Whether you seek a captivating perfume for men or a mesmerizing fragrance for women, our curated collection has something for everyone.'
  ).replace(/House of EM5/gi, 'Dal Al Areej');

  return (
    <div className="bg-[#FAF3EB] text-[#2A0D18]">
      {/* SECTION 3: Full-Bleed Hero Banner Carousel — Deep Burgundy Gradient with Brushed Gold CTA */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#4A1528] via-[#3B1020] to-[#2A0A15] text-[#FAF3EB] border-b border-[#5A2237]">
        <div className="w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] transition-colors duration-700 flex items-center">
          <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-12 lg:px-16 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
              {/* #C59B56 Brushed Gold eyebrow text */}
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] font-bold text-[#C59B56]">
                {currentHero.eyebrow}
              </p>
              {/* #FAF3EB serif heading */}
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#FAF3EB] leading-[1.08]">
                {currentHero.title}
              </h1>
              {/* #E2D3C5 muted subtitle */}
              <p className="text-sm sm:text-base text-[#E2D3C5] max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                {currentHero.subtitle}
              </p>
              <div className="pt-2">
                {/* Brushed Gold (#C59B56) hero CTA button with #2A0D18 text */}
                <button
                  onClick={currentHero.onCta}
                  className="inline-flex items-center gap-3 bg-[#C59B56] hover:bg-[#B08642] text-[#2A0D18] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer shadow-sm"
                >
                  <span>{currentHero.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Campaign Bottle Showcase */}
            <div className="lg:col-span-5 flex items-center justify-center gap-4 sm:gap-8 relative">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-25 bg-[#C59B56] pointer-events-none" />
              {currentHero.showcaseProducts.map((prod, idx) => (
                <div
                  key={prod.id}
                  onClick={() => openProductDetail(prod.id)}
                  className={`cursor-pointer transition-transform duration-500 hover:scale-105 ${
                    idx === 1 ? 'hidden sm:block translate-y-6' : ''
                  }`}
                >
                  <div className="w-48 h-60 sm:w-56 sm:h-72 bg-[#FAF3EB] border border-[#5A2237] hover:border-[#C59B56] shadow-xl p-4 flex flex-col items-center justify-center transition-colors">
                    <LuxuryBottle product={prod} size="md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Left / Right Carousel Arrows */}
        <button
          onClick={() =>
            setHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
          }
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-[#2A0A15] hover:bg-[#C59B56] border border-[#5A2237] text-[#FAF3EB] hover:text-[#2A0D18] flex items-center justify-center transition-colors cursor-pointer z-20 shadow-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setHeroSlide((prev) => (prev + 1) % heroSlides.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-[#2A0A15] hover:bg-[#C59B56] border border-[#5A2237] text-[#FAF3EB] hover:text-[#2A0D18] flex items-center justify-center transition-colors cursor-pointer z-20 shadow-xs"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dot Pagination */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setHeroSlide(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2.5 transition-all cursor-pointer ${
                heroSlide === index
                  ? 'w-8 bg-[#C59B56]'
                  : 'w-2.5 bg-[#FAF3EB]/40 hover:bg-[#C59B56] border border-[#5A2237]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 4: Editorial Brand Intro & "Shop By Gender" 3-Column Visual Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto bg-[#FAF3EB]">
        <div className="max-w-3xl mx-auto text-center space-y-5 mb-14">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#3B1020] tracking-tight">
            {brandConfig.tagline || 'A Symphony of Fragrance'}
          </h2>
          <p className="text-sm sm:text-base text-[#6B4C58] leading-relaxed">
            {symphonyDescription}
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigateToCatalog({ category: 'All' })}
              className="bg-[#3B1020] text-[#FAF3EB] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2A0A15] transition-colors cursor-pointer"
            >
              Shop All Perfumes
            </button>
          </div>
        </div>

        {/* 3-Column Full-Bleed Portrait Card Grid: Men, Women, Unisex */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              gender: 'Men' as const,
              title: 'Men',
              subtitle: 'Bold Woods, Crisp Citrus & Smoky Leather',
              sampleProduct: products.find((p) => p.gender === 'Men') || products[1],
            },
            {
              gender: 'Women' as const,
              title: 'Women',
              subtitle: 'Velvet Florals, Warm Vanilla & White Musk',
              sampleProduct: products.find((p) => p.gender === 'Women') || products[4],
            },
            {
              gender: 'Unisex' as const,
              title: 'Unisex',
              subtitle: 'Opulent Oud, Amber Spices & Modern Elixirs',
              sampleProduct: products.find((p) => p.gender === 'Unisex') || products[0],
            },
          ].map((card) => (
            <div
              key={card.gender}
              onClick={() => navigateToCatalog({ gender: card.gender })}
              className="group relative h-[420px] sm:h-[460px] bg-[#F3E8DC] hover:bg-white overflow-hidden cursor-pointer border border-[#E5D7C8] hover:border-[#C59B56] flex flex-col justify-between p-8 transition-all"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] font-bold">
                <span className="text-[#2A0D18]">{brandConfig.brandName || 'DAL AL AREEJ'}</span>
                <span className="text-[#C59B56] group-hover:translate-x-1 transition-transform">
                  EXPLORE →
                </span>
              </div>

              <div className="my-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <div className="w-44 h-56 flex items-center justify-center">
                  <LuxuryBottle product={card.sampleProduct} size="md" />
                </div>
              </div>

              <div className="relative z-10 text-center bg-[#FAF3EB] py-4 px-4 border border-[#E5D7C8] group-hover:border-[#C59B56] transition-colors shadow-xs">
                <h3 className="font-serif text-3xl text-[#3B1020] font-normal tracking-wide">
                  {card.title}
                </h3>
                <p className="text-xs text-[#6B4C58] mt-1">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Featured Products Grid */}
      <section className="py-16 sm:py-20 bg-[#F3E8DC]/60 border-y border-[#E5D7C8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#3B1020] tracking-tight">
              Featured Products
            </h2>
            <p className="text-sm sm:text-base text-[#6B4C58]">
              Indulge in the enchanting world of perfumes with Dal Al Areej, the best perfume brand in India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigateToCatalog({ category: 'All' })}
              className="bg-[#3B1020] text-[#FAF3EB] px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2A0A15] transition-colors cursor-pointer"
            >
              Shop All Products
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: Horizontal Category Slider (Shop by Collection) */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto bg-[#FAF3EB]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#C59B56] font-bold mb-1">
              CURATED FORMATS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#3B1020]">
              Shop by Collection
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollCollections('left')}
              aria-label="Scroll collections left"
              className="w-10 h-10 border border-[#E5D7C8] bg-[#F3E8DC] text-[#2A0D18] hover:bg-[#3B1020] hover:border-[#3B1020] hover:text-[#FAF3EB] flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
            >
              ❮
            </button>
            <button
              onClick={() => scrollCollections('right')}
              aria-label="Scroll collections right"
              className="w-10 h-10 border border-[#E5D7C8] bg-[#F3E8DC] text-[#2A0D18] hover:bg-[#3B1020] hover:border-[#3B1020] hover:text-[#FAF3EB] flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
            >
              ❯
            </button>
          </div>
        </div>

        <div
          ref={categorySliderRef}
          className="flex items-stretch gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'thin' }}
        >
          {collectionCategories.map((cat) => {
            const sample =
              products.find((p) => p.format === cat.name) || products[0];
            return (
              <div
                key={cat.name}
                onClick={() => navigateToCatalog({ category: cat.name })}
                className="min-w-[240px] sm:min-w-[260px] snap-start group cursor-pointer border border-[#E5D7C8] hover:border-[#C59B56] bg-[#F3E8DC] flex flex-col transition-colors"
              >
                <div className="aspect-square w-full bg-[#FAF3EB]/80 group-hover:bg-[#FAF3EB] flex items-center justify-center p-6 overflow-hidden relative transition-colors">
                  <div className="w-36 h-44 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                    <LuxuryBottle product={sample} size="sm" />
                  </div>
                </div>
                <div className="p-4 text-center border-t border-[#E5D7C8] bg-[#F3E8DC]">
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#2A0D18] group-hover:text-[#3B1020] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#6B4C58] mt-0.5">{cat.subtitle}</p>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#C59B56] mt-1.5">
                    EXPLORE →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: Private Blends Spotlight Banner — Deep Burgundy Gradient */}
      <section className="bg-gradient-to-br from-[#4A1528] via-[#3B1020] to-[#2A0A15] text-[#FAF3EB] py-20 px-4 sm:px-8 lg:px-12 border-y border-[#5A2237]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#2A0A15] border border-[#5A2237] text-[#C59B56] px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B56]" />
              <span>RESERVE ATELIER COLLECTION</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-[#FAF3EB]">
              Private Blends
            </h2>
            <p className="text-sm sm:text-base text-[#E2D3C5] max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Indulge in the enchanting world of perfumes with Dal Al Areej, the best perfume brand in India.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigateToCatalog({ category: 'Private Blends' })}
                className="bg-[#C59B56] hover:bg-[#B08642] text-[#2A0D18] px-9 py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer shadow-xs"
              >
                Shop Private Blends
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center gap-6">
            {products
              .filter((p) => p.format === 'Private Blends')
              .slice(0, 3)
              .map((pb) => (
                <div
                  key={pb.id}
                  onClick={() => openProductDetail(pb.id)}
                  className="bg-[#FAF3EB] border border-[#5A2237] hover:border-[#C59B56] p-4 cursor-pointer transition-all group shadow-sm"
                >
                  <div className="w-28 sm:w-36 h-44 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <LuxuryBottle product={pb} size="sm" />
                  </div>
                  <p className="text-[11px] text-center text-[#2A0D18] font-bold mt-2 line-clamp-1 group-hover:text-[#3B1020]">
                    {pb.name.split('|')[0].trim()}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: "Shop by Notes" Interactive Scent Explorer Grid (All 23 Notes) */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto bg-[#FAF3EB]">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#3B1020] tracking-tight">
            Shop by Notes
          </h2>
          <p className="text-sm sm:text-base text-[#6B4C58]">
            Indulge in the enchanting world of perfumes with Dal Al Areej, the best perfume.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {ALL_23_SCENT_NOTES.map((note) => (
            <button
              key={note.name}
              onClick={() => navigateToCatalog({ note: note.name as ScentNoteTag })}
              className="group bg-[#F3E8DC] hover:bg-white border border-[#E5D7C8] hover:border-[#C59B56] transition-all p-3.5 text-left flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-11 h-11 shrink-0 rounded-full bg-[#FAF3EB] group-hover:bg-[#3B1020] border border-[#E5D7C8] flex items-center justify-center text-[#3B1020] group-hover:text-[#FAF3EB] font-serif text-base font-bold transition-colors">
                {note.name.slice(0, 2)}
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-[#2A0D18] group-hover:text-[#3B1020] truncate transition-colors">
                  {note.name}
                </h3>
                <p className="text-[11px] text-[#6B4C58] truncate">{note.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 9: Instagram Community Feed Section */}
      <section className="py-16 sm:py-20 bg-[#F3E8DC]/60 border-t border-[#E5D7C8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#3B1020] tracking-tight">
              Catch the Dal Al Areej energy on Instagram!
            </h2>
            <p className="text-sm sm:text-base text-[#6B4C58]">
              A curated feed of aroma, artistry, and allure—join the fragrance journey.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {featuredProducts.slice(0, 6).map((item, idx) => (
              <div
                key={item.id}
                onClick={() => openProductDetail(item.id)}
                className="group relative aspect-square bg-[#F3E8DC] border border-[#E5D7C8] hover:border-[#C59B56] overflow-hidden cursor-pointer flex flex-col items-center justify-center p-4 transition-colors"
              >
                <div className="w-28 h-36 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <LuxuryBottle product={item} size="sm" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#6B4C58] font-semibold mt-2">
                  {brandConfig.instagramHandle || '@dalalareej'} • #{idx + 1}
                </span>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#2A0A15]/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[#FAF3EB] p-3 text-center">
                  <Instagram className="w-6 h-6 mb-2 text-[#C59B56]" />
                  <p className="text-xs font-bold line-clamp-1">
                    {item.name.split('|')[0].trim()}
                  </p>
                  <p className="text-[10px] text-[#E2D3C5] mt-1">{item.notesLine}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
