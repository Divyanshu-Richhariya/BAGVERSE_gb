import React from 'react';
import {
  Building2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
  Users,
  CheckCircle,
} from 'lucide-react';

interface HeroSectionProps {
  onShopNow?: () => void;
  onBulkInquiry?: () => void;
  onCustomDesign?: () => void;
  onNavigate?: (view: string, params?: any) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onBulkInquiry,
  onCustomDesign,
  onNavigate,
}) => {
  const handleShop = () => {
    if (onShopNow) onShopNow();
    else if (onNavigate) onNavigate('products');
  };

  const handleBulk = () => {
    if (onBulkInquiry) onBulkInquiry();
    else if (onNavigate) onNavigate('bulk');
  };

  const handleCustom = () => {
    if (onCustomDesign) onCustomDesign();
    else if (onNavigate) onNavigate('custom-studio');
  };

  const handleDetail = () => {
    if (onNavigate) onNavigate('product-detail', { id: 'prod-01' });
    else if (onShopNow) onShopNow();
  };

  return (
    <div className="relative bg-[#0a0a0a] text-[#e5e5e5] overflow-hidden py-16 lg:py-24 border-b border-[#222222]">
      {/* Subtle Dark Gold Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text & Dual CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-[#111111] border border-[#c5a059]/30 px-3.5 py-1 text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Direct Factory Atelier & Bulk Production</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif italic text-white leading-tight tracking-tight">
              Engineered for Precision.<br />
              <span className="text-[#c5a059]">Crafted for Scale.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#888888] max-w-2xl leading-relaxed font-sans">
              From bespoke executive laptop backpacks for distinguished professionals to 10,000+ custom-branded study bags for India's premier institutes and universities. Manufactured in Gurugram, India.
            </p>

            {/* Dual Core CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* B2C Retail Flow */}
              <button
                type="button"
                onClick={handleShop}
                className="flex-1 px-6 py-4 bg-[#111111] hover:bg-[#161616] text-white border border-[#333333] hover:border-[#c5a059] transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#0a0a0a] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-[#888888] font-bold uppercase tracking-wider">Individual Order</p>
                    <p className="text-xs font-serif italic text-white">Explore Retail Catalog</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#c5a059] group-hover:translate-x-1 transition-transform" />
              </button>

              {/* B2B Bulk Flow */}
              <button
                type="button"
                onClick={handleBulk}
                className="flex-1 px-6 py-4 bg-[#c5a059] hover:bg-[#dfba73] text-black transition-all flex items-center justify-between group cursor-pointer shadow-lg shadow-[#c5a059]/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-black text-[#c5a059] flex items-center justify-center font-bold">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-black/80 font-bold uppercase tracking-wider">Institutional & Corporate</p>
                    <p className="text-xs font-serif italic font-bold text-black">Get Factory Quotation</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Micro Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 text-xs text-[#888888] border-t border-[#222222]">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#888888]">500+ Institutes Supplied</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#888888]">Custom Slabs & Logo</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#888888]">2-Year Factory Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column Featured Product Hero Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl">
              <div className="relative h-72 sm:h-80 overflow-hidden mb-5 group border border-[#1a1a1a]">
                <img
                  src="https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=900&auto=format&fit=crop&q=80"
                  alt="GB Executive Pro Laptop Backpack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                />
                <div className="absolute top-3 left-3 bg-[#c5a059] text-black text-[9px] font-bold px-2.5 py-1 uppercase tracking-widest">
                  Flagship 2026 Edition
                </div>
                <div className="absolute bottom-3 right-3 bg-[#0a0a0a]/90 text-[#888888] text-[9px] uppercase tracking-wider px-2.5 py-1 border border-[#333333]">
                  SKU: GB-LPT-PRO15
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif italic font-bold text-xl text-white">GB Executive Pro 15.6"</h3>
                  <p className="text-xs text-[#888888] mt-0.5">1000D Ballistic Nylon • Anti-Theft • USB Port</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#666666] line-through">₹2,499</span>
                  <p className="text-2xl font-serif italic font-bold text-[#c5a059]">₹1,699</p>
                  <span className="text-[9px] uppercase tracking-wider text-[#c5a059] font-bold">Bulk from ₹849/unit</span>
                </div>
              </div>

              {/* Quick Action */}
              <div className="mt-5 pt-4 border-t border-[#222222] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleDetail}
                  className="flex-1 py-2.5 bg-[#141414] hover:bg-[#1a1a1a] text-[#e5e5e5] text-[10px] uppercase tracking-widest font-semibold text-center transition-colors cursor-pointer border border-[#333333] hover:border-[#c5a059]"
                >
                  View Details & Slabs
                </button>
                <button
                  type="button"
                  onClick={handleCustom}
                  className="py-2.5 px-5 bg-[#c5a059] hover:bg-[#dfba73] text-black text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer"
                >
                  Customize Logo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
