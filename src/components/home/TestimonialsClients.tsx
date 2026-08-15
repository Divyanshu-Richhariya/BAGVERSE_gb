import React from 'react';
import { Star, CheckCircle, Quote, Building2 } from 'lucide-react';

export const TestimonialsClients: React.FC = () => {
  const clients = [
    { name: 'Allen Career Institute', location: 'Kota, Rajasthan', type: '50,000+ Bags / Year' },
    { name: 'Delhi Public School Society', location: 'Pan-India', type: 'Annual School Supplier' },
    { name: 'TechCorp India', location: 'Bengaluru / Hyderabad', type: 'Corporate Welcome Kits' },
    { name: 'Resonance Eduventures', location: 'Kota / Jaipur', type: 'Student Study Backpacks' },
    { name: 'Aakash Educational Services', location: 'New Delhi', type: 'Foundation Batch Kits' },
    { name: 'FIITJEE Ltd.', location: 'National Centres', type: 'Institutional Backpacks' },
  ];

  const testimonials = [
    {
      name: 'Dr. Vivek Agrawal',
      role: 'Director of Procurement',
      org: 'Allen Career Institute, Kota',
      quote:
        'GB Pvt. Limited has been our exclusive bag manufacturing partner for 3 consecutive academic sessions. Their bags handle the intense 15kg load of our study modules without a single strap failure. Their customized Pantone color matching and timely batch dispatches are unparalleled.',
      rating: 5,
    },
    {
      name: 'Pooja Verma',
      role: 'Head of Administrative Services',
      org: 'Delhi Public School Society',
      quote:
        'The orthopedic spine support and reflective safety piping on the ErgoKid backpacks received glowing praise from our student parent committee. Delivery was seamless across 8 satellite campuses.',
      rating: 5,
    },
    {
      name: 'Amitabh Sen',
      role: 'VP People & Culture',
      org: 'TechCorp Solutions',
      quote:
        'The GB Elite Vegan Leatherette bags ordered for our 2026 Executive Summit were of bespoke luxury quality. The blind debossed logo branding looked world-class. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-[#050505] text-[#e5e5e5] border-b border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Logos Strip */}
        <div className="mb-16 text-center">
          <p className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.25em] mb-6">
            Trusted by 500+ Leading Educational Institutes & Enterprises
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {clients.map((c, i) => (
              <div
                key={i}
                className="bg-[#0d0d0d] hover:bg-[#111111] p-4 border border-[#222222] hover:border-[#c5a059]/50 flex flex-col items-center justify-center text-center transition-all group"
              >
                <Building2 className="w-5 h-5 text-[#c5a059] mb-1.5 group-hover:scale-105 transition-transform" />
                <span className="font-serif italic font-bold text-xs text-white leading-tight">{c.name}</span>
                <span className="text-[9px] uppercase tracking-wider text-[#666666] mt-1">{c.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
            Institutional Endorsements
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Feedback from educational leaders and corporate procurement partners nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#0d0d0d] p-7 border border-[#222222] hover:border-[#c5a059]/50 transition-all flex flex-col justify-between relative shadow-xl"
            >
              <Quote className="w-8 h-8 text-[#c5a059]/15 absolute top-5 right-5 pointer-events-none" />
              <div>
                <div className="flex items-center gap-1 text-[#c5a059] mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#c5a059]" />
                  ))}
                </div>
                <p className="text-xs text-[#aaaaaa] leading-relaxed italic font-serif">"{t.quote}"</p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#1f1f1f] flex items-center gap-3">
                <div className="w-8 h-8 bg-[#141414] border border-[#c5a059] text-[#c5a059] font-serif italic font-bold text-xs flex items-center justify-center">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif italic font-bold text-xs text-white">{t.name}</p>
                  <p className="text-[10px] text-[#c5a059] uppercase tracking-wider">{t.role}</p>
                  <p className="text-[10px] text-[#666666]">{t.org}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
