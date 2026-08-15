import React from 'react';
import { ShieldCheck, Cpu, Factory, Truck, Check, RefreshCw, Award, BadgeCheck } from 'lucide-react';

export const WhyChooseGB: React.FC = () => {
  const highlights = [
    {
      icon: <Factory className="w-6 h-6 text-[#c5a059]" />,
      title: '100% In-House Manufacturing',
      desc: 'Our 45,000 sq.ft. plant in Gurugram features automated computerized pattern stitchers, high-speed silk-screen lines, and zero outsourcing.',
    },
    {
      icon: <Award className="w-6 h-6 text-[#c5a059]" />,
      title: 'Heavy Bar-Tack Stress Points',
      desc: 'All load-bearing strap anchors are reinforced with 42-stitch automated bar-tacking, easily handling 15kg to 20kg daily student load.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#c5a059]" />,
      title: 'Genuine YKK Zippers & Ballistic Fabrics',
      desc: 'We never cut corners. Every bag uses authentic high-cycle YKK zippers and 1000D to 1680D abrasion-resistant water-repellent polymers.',
    },
    {
      icon: <BadgeCheck className="w-6 h-6 text-[#c5a059]" />,
      title: 'ISO 9001 & CE Certified Process',
      desc: 'Rigorous 5-point quality inspection: tensile stitch pull test, zipper life cycle, drop test, waterproof splash barrier, and colorfastness.',
    },
    {
      icon: <Truck className="w-6 h-6 text-[#c5a059]" />,
      title: 'Pan-India Fleet & Freight Integration',
      desc: 'From single retail deliveries via Blue Dart Express to 10-ton full truckload (FTL) bulk consignments via VRL and TCI Freight.',
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-[#c5a059]" />,
      title: '2-Year Direct Factory Replacement',
      desc: 'We stand behind our craftsmanship. Any manufacturing or seam defect within 24 months is resolved with instant replacement.',
    },
  ];

  return (
    <section className="py-20 bg-[#0a0a0a] text-[#e5e5e5] border-b border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.2em] border border-[#c5a059]/40 bg-[#111111] px-3 py-1">
            Manufacturing Heritage
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
            Why India's Top Brands & Institutes Trust GB Pvt. Limited
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Uncompromising industrial-grade engineering that outlasts standard commercial market bags.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-7 bg-[#0d0d0d] hover:bg-[#111111] border border-[#222222] hover:border-[#c5a059] transition-all group"
            >
              <div className="w-12 h-12 bg-[#141414] text-[#c5a059] flex items-center justify-center mb-5 border border-[#c5a059]/30 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>
              <h3 className="font-serif italic font-bold text-base text-white mb-2">{item.title}</h3>
              <p className="text-xs text-[#888888] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
