import React from 'react';
import { useStore } from '../context/StoreContext';
import { Feather, ArrowRight } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { setActiveView, setActiveCategoryFilter, brandConfig } = useStore();

  return (
    <div className="w-full bg-[#FAF3EB] text-[#2A0D18]">
      {/* Hero — Deep Burgundy Gradient */}
      <section className="relative py-20 bg-gradient-to-br from-[#4A1528] via-[#3B1020] to-[#2A0A15] text-[#FAF3EB] border-b border-[#5A2237] text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.32em] text-[#C59B56] font-bold">
            <Feather className="w-3.5 h-3.5" />
            <span>{brandConfig.brandName || 'Dal Al Areej'} · India</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-wide text-[#FAF3EB]">
            Accessible Luxury Perfumery
          </h1>
          <p className="text-[#E2D3C5] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Born in Indore with a singular mission: crafting 30%+ high-oil extraits, alcohol-free solid
            balms, and bold original signatures designed specifically to perform in Indian weather.
          </p>
        </div>
      </section>

      {/* Chapter 1 */}
      <section className="py-20 bg-[#FAF3EB] border-b border-[#E5D7C8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C59B56] font-bold">
                01. Why We Exist
              </span>
              <h2 className="font-serif text-3xl text-[#3B1020]">
                Niche Concentration Without Designer Markups
              </h2>
              <p className="text-xs sm:text-sm text-[#6B4C58] leading-relaxed">
                Most mass fragrances contain 8–12% oil diluted in harsh alcohol that vanishes within two hours
                of stepping outdoors. Dal Al Areej compounds every bottle at 30%+ fragrance oil concentration
                using IFRA-certified imported absolutes.
              </p>
              <p className="text-xs sm:text-sm text-[#6B4C58] leading-relaxed">
                Alongside beloved world inspirations like Viking, Nomad, and Constant, our original Indian
                creations—led by our cult smoky <strong className="font-bold text-[#2A0D18]">Aghori</strong>—have
                earned over 100,000 loyal wearers nationwide.
              </p>
            </div>

            <div className="md:col-span-6 p-8 bg-[#F3E8DC] border border-[#E5D7C8] shadow-md text-center space-y-4">
              <span className="font-serif text-6xl text-[#C59B56] block font-bold">30%+</span>
              <h3 className="font-serif text-xl text-[#3B1020]">Extrait Oil Concentration</h3>
              <p className="text-xs text-[#6B4C58] leading-relaxed">
                Small-batch maceration allows our oud, saffron, bergamot, and amber notes to bond deeply,
                delivering 8 to 14+ hours of radiant performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Formats */}
      <section className="py-20 bg-[#F3E8DC]/60 border-b border-[#E5D7C8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C59B56] font-bold">
              02. Five Scent Formats
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#3B1020]">
              Engineered For Every Moment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-[#C59B56] font-bold">50ml &amp; 100ml</span>
              <h4 className="font-serif text-lg text-[#3B1020]">Perfume Sprays</h4>
              <p className="text-xs text-[#6B4C58] leading-relaxed">
                Heavy glass flacons with pressurized fine-mist atomizers for daily and evening wear.
              </p>
            </div>

            <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-[#C59B56] font-bold">12g Pocket Tin</span>
              <h4 className="font-serif text-lg text-[#3B1020]">Solid Perfumes</h4>
              <p className="text-xs text-[#6B4C58] leading-relaxed">
                Alcohol-free beeswax, organic shea butter, and cold-pressed jojoba oil balms—TSA friendly.
              </p>
            </div>

            <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-[#C59B56] font-bold">15ml Roll-On</span>
              <h4 className="font-serif text-lg text-[#3B1020]">Elixir Series</h4>
              <p className="text-xs text-[#6B4C58] leading-relaxed">
                Pure oil-based attar-modern roll-ons designed for intense skin longevity and zero sting.
              </p>
            </div>

            <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-[#C59B56] font-bold">15ml Diffuser</span>
              <h4 className="font-serif text-lg text-[#3B1020]">DriveTherapy</h4>
              <p className="text-xs text-[#6B4C58] leading-relaxed">
                Artisanal beechwood hanging car perfumes keeping your cabin refined for up to 45 days.
              </p>
            </div>
          </div>

          <div className="mt-14 text-center">
            <button
              onClick={() => {
                setActiveCategoryFilter('All');
                setActiveView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs font-bold uppercase tracking-[0.2em] transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Browse Full Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
