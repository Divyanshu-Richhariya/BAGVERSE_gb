import React from 'react';
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  RotateCcw,
  Award,
  CreditCard,
  MessageCircle,
} from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, params?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#050505] text-[#888888] border-t border-[#222222] text-xs">
      {/* Value Proposition Strip */}
      <div className="border-b border-[#1f1f1f] bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#111111] text-[#c5a059] flex items-center justify-center shrink-0 border border-[#c5a059]/30">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif italic font-bold text-white text-xs">Factory Direct Quality</p>
                <p className="text-[10px] text-[#666666] uppercase tracking-wider">100% In-house ISO 9001</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#111111] text-[#c5a059] flex items-center justify-center shrink-0 border border-[#c5a059]/30">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif italic font-bold text-white text-xs">B2B Institutional Bulk</p>
                <p className="text-[10px] text-[#666666] uppercase tracking-wider">Custom Emblems & Tier Slabs</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#111111] text-[#c5a059] flex items-center justify-center shrink-0 border border-[#c5a059]/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif italic font-bold text-white text-xs">2 Years Warranty</p>
                <p className="text-[10px] text-[#666666] uppercase tracking-wider">Reinforced YKK & Double Seams</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#111111] text-[#c5a059] flex items-center justify-center shrink-0 border border-[#c5a059]/30">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif italic font-bold text-white text-xs">Express Dispatch</p>
                <p className="text-[10px] text-[#666666] uppercase tracking-wider">Pan-India Freight Logistics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Brief */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-[#c5a059] bg-[#111111] flex items-center justify-center font-serif text-lg italic text-[#c5a059] font-bold">
                GB
              </div>
              <div>
                <span className="font-serif italic font-bold text-base text-white">GB Pvt. Limited</span>
                <p className="text-[9px] text-[#c5a059] uppercase tracking-[0.2em] font-semibold">
                  Bag Manufacturer & Bulk Exporter
                </p>
              </div>
            </div>

            <p className="text-[#888888] text-xs leading-relaxed max-w-sm">
              GB Pvt. Limited is an Indian luxury and institutional bag manufacturer headquartered in Gurugram, Haryana. Supplying bespoke study backpacks, coaching kits, executive laptop bags, and duffles to over 500+ institutions nationwide.
            </p>

            <div className="space-y-2 text-xs text-[#888888]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <span>Plot No. 42, Udyog Vihar Phase IV, Industrial Area, Gurugram, Haryana - 122016</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span>Sales & Bulk Enquiries: +91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span>Institutional Desk: bulk-orders@gbpvt.com</span>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-serif italic font-bold text-white text-xs uppercase tracking-wider mb-4 border-l border-[#c5a059] pl-2 text-[#c5a059]">
              Bag Collections
            </h4>
            <ul className="space-y-2.5 text-[#888888]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'College & Coaching Bags' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Coaching Institute Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'School Bags' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Orthopedic School Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'Laptop & Office Bags' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Executive Laptop Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'Travel & Duffle Bags' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Travel & Duffle Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'Sling Bags' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Urban Crossbody Slings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'Promotional & Tote Bags' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Eco Canvas Tote Bags
                </button>
              </li>
            </ul>
          </div>

          {/* B2B Institutional Hub */}
          <div>
            <h4 className="font-serif italic font-bold text-white text-xs uppercase tracking-wider mb-4 border-l border-[#c5a059] pl-2 text-[#c5a059]">
              B2B Institutional
            </h4>
            <ul className="space-y-2.5 text-[#888888]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bulk')}
                  className="hover:text-white transition-colors text-[#c5a059] cursor-pointer"
                >
                  Request Bulk Quotation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('custom-studio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Custom Logo Printing Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bulk')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Volume Tier Slabs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Institutional Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Factory Sample Request
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support & Legal */}
          <div>
            <h4 className="font-serif italic font-bold text-white text-xs uppercase tracking-wider mb-4 border-l border-[#c5a059] pl-2 text-[#c5a059]">
              Support & Tracking
            </h4>
            <ul className="space-y-2.5 text-[#888888]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('customer-dashboard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Track Consignment
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('customer-dashboard', { tab: 'quotes' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  View Quotations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Concierge & Tickets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Warranty & Standards
                </button>
              </li>
              <li>
                <span className="text-[11px] text-[#555555] block pt-1">
                  GSTIN: 07AAAAA0000A1Z5
                </span>
                <span className="text-[10px] text-[#444444] block">
                  CIN: U18101HR2018PTC078901
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with payment trust */}
        <div className="mt-12 pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-[#555555]">
          <p>© 2026 GB Pvt. Limited. All rights reserved. Private & Confidential.</p>

          <div className="flex items-center gap-3">
            <span className="text-[10px] text-[#666666]">Verified Bank & Gateway:</span>
            <div className="flex items-center gap-2 bg-[#111111] px-3 py-1 border border-[#222222] font-mono text-[9px] text-[#888888]">
              <span>UPI</span>
              <span>•</span>
              <span>Cards</span>
              <span>•</span>
              <span>NetBanking</span>
              <span>•</span>
              <span>Corporate PO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/919876543210?text=Hi%20GB%20Pvt%20Limited,%20I%20am%20interested%20in%20bags%20and%20quotations"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-[#111111] hover:bg-[#161616] text-[#c5a059] p-3.5 shadow-2xl flex items-center gap-2 font-bold text-xs transition-all border border-[#c5a059]/40 hover:border-[#c5a059]"
      >
        <MessageCircle className="w-5 h-5 text-[#c5a059]" />
        <span className="hidden sm:inline uppercase tracking-wider text-[10px]">WhatsApp Desk</span>
      </a>
    </footer>
  );
};
