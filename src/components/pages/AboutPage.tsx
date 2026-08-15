import React from 'react';
import {
  Factory,
  ShieldCheck,
  Award,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const AboutPage: React.FC<{ onNavigateBulk: () => void }> = ({ onNavigateBulk }) => {
  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-widest bg-[#141414] border border-[#c5a059]/40 px-3.5 py-1">
            Our Heritage & Craftsmanship
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Crafting India’s Toughest Bags Since 2018
          </h1>
          <p className="text-xs sm:text-sm text-[#888888] leading-relaxed font-sans">
            GB Pvt. Limited was founded with a singular purpose: to replace flimsy, imported backpacks with industrial-grade, ergonomically sound Indian manufacturing built to survive the daily grind of students and professionals alike.
          </p>
        </div>

        {/* Manufacturing Plant Stats */}
        <div className="bg-[#0d0d0d] text-white p-8 sm:p-12 border border-[#222222] shadow-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-serif text-[#c5a059]">45,000+</p>
              <p className="text-[10px] text-[#888888] mt-1 uppercase tracking-wider font-semibold">Sq. Ft. Plant in Gurugram</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-serif text-[#c5a059]">500,000+</p>
              <p className="text-[10px] text-[#888888] mt-1 uppercase tracking-wider font-semibold">Bags Produced Annually</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-serif text-[#c5a059]">500+</p>
              <p className="text-[10px] text-[#888888] mt-1 uppercase tracking-wider font-semibold">Institutions & Corporates</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-serif text-[#c5a059]">2 Years</p>
              <p className="text-[10px] text-[#888888] mt-1 uppercase tracking-wider font-semibold">Factory Seam Warranty</p>
            </div>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0d0d0d] p-8 border border-[#222222] shadow-2xl space-y-3">
            <div className="w-12 h-12 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold">
              <Factory className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-white">100% In-House Production</h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              We own every stage of our supply chain—from computer numerical pattern cutting and multi-needle embroidery machines to computerized tensile testing rigs.
            </p>
          </div>

          <div className="bg-[#0d0d0d] p-8 border border-[#222222] shadow-2xl space-y-3">
            <div className="w-12 h-12 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-white">42-Stitch Bar-Tack Points</h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              Where other bags tear under the weight of textbooks and laptops, GB bags use automated 42-stitch bar-tacking on all shoulder load zones to withstand 20kg drops.
            </p>
          </div>

          <div className="bg-[#0d0d0d] p-8 border border-[#222222] shadow-2xl space-y-3">
            <div className="w-12 h-12 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-white">Institutional Bespoke Slabs</h3>
            <p className="text-xs text-[#888888] leading-relaxed">
              We specialize in custom batches for India’s premier institutes like Allen, DPS, FIITJEE, and TechCorp, delivering custom insignia and GST invoicing at direct factory rates.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#141414] border border-[#c5a059]/40 p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <h3 className="text-2xl font-serif text-white tracking-tight">Looking for Institutional Bags for Your Campus?</h3>
            <p className="text-xs sm:text-sm text-[#888888] mt-1">
              Request a free factory physical sample kit delivered to your administration office in 48 hours.
            </p>
          </div>
          <button
            onClick={onNavigateBulk}
            className="px-6 py-3.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-lg transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Request Sample Kit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
