import React from 'react';
import { Palette, Sparkles, UploadCloud, Layers, ArrowRight, ShieldCheck } from 'lucide-react';

interface CustomBagBannerProps {
  onNavigateCustom?: () => void;
  onOpenStudio?: () => void;
}

export const CustomBagBanner: React.FC<CustomBagBannerProps> = ({ onNavigateCustom, onOpenStudio }) => {
  const handleLaunch = onNavigateCustom || onOpenStudio || (() => {});
  return (
    <section className="py-16 bg-[#050505] text-[#e5e5e5] border-b border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0d0d0d] p-8 sm:p-12 border border-[#222222] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Palette className="w-3.5 h-3.5" />
                <span>Bespoke Design Atelier</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
                Have a Specific Design in Mind? <br />
                <span className="text-[#c5a059]">We Manufacture to Your Exact Specs</span>.
              </h3>

              <p className="text-xs sm:text-sm text-[#888888] leading-relaxed max-w-xl">
                Upload your institute or corporate logo, select fabric (Ballistic Nylon, Canvas, PU Leather), choose branding techniques (HD Embroidery, Screen Printing, Debossing), and receive an instant prototype estimate in 24 hours.
              </p>

              {/* 3 Step Visual Flow */}
              <div className="grid grid-cols-3 gap-3 pt-3">
                <div className="bg-[#111111] p-3.5 border border-[#222222] text-center">
                  <span className="w-5 h-5 bg-[#0a0a0a] border border-[#c5a059] text-[#c5a059] font-serif italic font-bold text-[11px] inline-flex items-center justify-center mb-1.5">
                    1
                  </span>
                  <p className="font-serif italic font-bold text-xs text-white">Select Silhouette</p>
                  <p className="text-[10px] text-[#666666] uppercase tracking-wider">Backpack, Duffle, Tote</p>
                </div>

                <div className="bg-[#111111] p-3.5 border border-[#222222] text-center">
                  <span className="w-5 h-5 bg-[#0a0a0a] border border-[#c5a059] text-[#c5a059] font-serif italic font-bold text-[11px] inline-flex items-center justify-center mb-1.5">
                    2
                  </span>
                  <p className="font-serif italic font-bold text-xs text-white">Upload Emblem</p>
                  <p className="text-[10px] text-[#666666] uppercase tracking-wider">Vector / High-res</p>
                </div>

                <div className="bg-[#111111] p-3.5 border border-[#222222] text-center">
                  <span className="w-5 h-5 bg-[#0a0a0a] border border-[#c5a059] text-[#c5a059] font-serif italic font-bold text-[11px] inline-flex items-center justify-center mb-1.5">
                    3
                  </span>
                  <p className="font-serif italic font-bold text-xs text-white">Factory Quote</p>
                  <p className="text-[10px] text-[#666666] uppercase tracking-wider">With 3D Render</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center space-y-4">
              <div className="w-full max-w-sm bg-[#111111] p-6 border border-[#222222] text-center space-y-4">
                <div className="w-12 h-12 bg-[#0a0a0a] border border-[#c5a059] text-[#c5a059] flex items-center justify-center mx-auto shadow-md">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif italic font-bold text-base text-white">Launch Customizer Studio</h4>
                  <p className="text-[11px] text-[#888888] mt-0.5">Interactive live preview with instant cost estimator</p>
                </div>

                <button
                  onClick={handleLaunch}
                  className="w-full py-3.5 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Start Customizing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
