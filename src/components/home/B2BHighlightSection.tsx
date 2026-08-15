import React from 'react';
import {
  Building2,
  GraduationCap,
  Briefcase,
  Layers,
  FileCheck2,
  Clock,
  Sparkles,
  ArrowRight,
  TrendingDown,
  CheckCircle2,
} from 'lucide-react';

interface B2BHighlightSectionProps {
  onNavigateBulk: () => void;
  onNavigateCustom: () => void;
}

export const B2BHighlightSection: React.FC<B2BHighlightSectionProps> = ({
  onNavigateBulk,
  onNavigateCustom,
}) => {
  return (
    <section className="py-20 bg-[#0a0a0a] text-[#e5e5e5] relative overflow-hidden border-b border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#111111] border border-[#c5a059]/40 text-[#c5a059] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
            <Building2 className="w-3.5 h-3.5" />
            <span>Dedicated Institutional Division</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
            Bespoke Manufacturing for <span className="text-[#c5a059]">Institutions & Enterprises</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            We partner directly with academic directors, procurement heads, and HR leaders to deliver tailored bag solutions with tiered volume discounts and rapid turnaround.
          </p>
        </div>

        {/* 3 Pillar Customer Verticals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Coaching Institutes & EdTech */}
          <div className="bg-[#0d0d0d] p-7 border border-[#222222] hover:border-[#c5a059] transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-[#141414] border border-[#c5a059]/30 text-[#c5a059] flex items-center justify-center mb-5">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif italic font-bold text-white">Coaching Institutes & EdTech</h3>
              <p className="text-xs text-[#888888] mt-2 leading-relaxed">
                Engineered for heavy study modules (Allen, Aakash, FIITJEE, Resonance). Heavy bar-tacked straps, tablet sleeves, dual bottle holders, and vibrant institute insignia printing.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs text-[#888888]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Holds 15kg+ heavy book modules</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Student ID / Roll number tag window</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Custom Pantone color match</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#1f1f1f]">
              <span className="text-[11px] uppercase tracking-wider text-[#c5a059] font-bold block">Bulk starting @ ₹440/unit</span>
            </div>
          </div>

          {/* Schools & Universities */}
          <div className="bg-[#0d0d0d] p-7 border border-[#222222] hover:border-[#c5a059] transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-[#141414] border border-[#c5a059]/30 text-[#c5a059] flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif italic font-bold text-white">Schools & K-12 Academies</h3>
              <p className="text-xs text-[#888888] mt-2 leading-relaxed">
                Orthopedic spine-support school bags with 3M reflective road safety strips and waterproof rain covers. Standardized house-color codes and embroidered school crests.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs text-[#888888]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Pediatric ergonomic back padding</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>3M Scotchlite safety visibility</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Junior (18L) & Senior (24L) sizes</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#1f1f1f]">
              <span className="text-[11px] uppercase tracking-wider text-[#c5a059] font-bold block">Bulk starting @ ₹520/unit</span>
            </div>
          </div>

          {/* Corporate & Annual Summits */}
          <div className="bg-[#0d0d0d] p-7 border border-[#222222] hover:border-[#c5a059] transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-[#141414] border border-[#c5a059]/30 text-[#c5a059] flex items-center justify-center mb-5">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif italic font-bold text-white">Corporate & Executive Gifting</h3>
              <p className="text-xs text-[#888888] mt-2 leading-relaxed">
                Premium vegan leatherette briefcases, 1000D ballistic laptop backpacks, and eco canvas totes for employee welcome kits, annual shareholder meets, and VIP clients.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs text-[#888888]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Blind debossed logo or metal emblem</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Custom luxury gift presentation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>GST Invoices for Input Tax Credit</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#1f1f1f]">
              <span className="text-[11px] uppercase tracking-wider text-[#c5a059] font-bold block">Bulk starting @ ₹849/unit</span>
            </div>
          </div>
        </div>

        {/* Volume Tier Pricing Banner Table */}
        <div className="bg-[#080808] p-6 border border-[#222222] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2 text-[#c5a059] text-[10px] uppercase tracking-widest font-bold">
              <TrendingDown className="w-4 h-4" />
              <span>Volume Discount Slabs</span>
            </div>
            <h4 className="text-lg font-serif italic font-bold text-white">The larger your order batch, the greater your unit savings</h4>
            <p className="text-xs text-[#888888]">Instant tiered calculation applied at checkout or negotiated through our institutional desk.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-[#111111] px-3.5 py-2 border border-[#222222] text-center">
              <span className="text-[9px] text-[#888888] uppercase tracking-wider font-bold block">1-9 Units</span>
              <span className="text-xs font-semibold text-[#e5e5e5]">Standard MRP</span>
            </div>
            <div className="bg-[#111111] px-3.5 py-2 border border-[#222222] text-center">
              <span className="text-[9px] text-[#888888] uppercase tracking-wider font-bold block">10-49 Units</span>
              <span className="text-xs font-bold text-[#c5a059]">~20% OFF</span>
            </div>
            <div className="bg-[#111111] px-3.5 py-2 border border-[#222222] text-center">
              <span className="text-[9px] text-[#888888] uppercase tracking-wider font-bold block">50-99 Units</span>
              <span className="text-xs font-bold text-[#c5a059]">~35% OFF</span>
            </div>
            <div className="bg-[#111111] px-3.5 py-2 border border-[#222222] text-center">
              <span className="text-[9px] text-[#888888] uppercase tracking-wider font-bold block">100-499 Units</span>
              <span className="text-xs font-bold text-[#c5a059]">~50% OFF</span>
            </div>
            <div className="bg-[#c5a059] text-black px-4 py-2 text-center font-bold text-xs">
              <span className="text-[9px] uppercase tracking-wider block font-black">500+ Units</span>
              <span>Direct Factory PO</span>
            </div>
          </div>

          <button
            onClick={onNavigateBulk}
            className="px-6 py-3.5 bg-[#141414] hover:bg-[#1a1a1a] text-white border border-[#333333] hover:border-[#c5a059] font-bold text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Open Bulk Portal</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#c5a059]" />
          </button>
        </div>
      </div>
    </section>
  );
};
