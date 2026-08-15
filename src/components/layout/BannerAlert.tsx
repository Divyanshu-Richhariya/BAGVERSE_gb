import React, { useState } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

interface BannerAlertProps {
  onNavigateBulk: () => void;
}

export const BannerAlert: React.FC<BannerAlertProps> = ({ onNavigateBulk }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#080808] text-[#c5a059] px-4 py-2 text-xs font-medium border-b border-[#222222] relative z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-2 py-0.5 tracking-[0.2em] uppercase shrink-0">
            Institutional Dispatch
          </span>
          <p className="text-[#aaaaaa] text-xs">
            Bespoke manufacturing for Coaching Institutes & Academies — Prototypes dispatched in 48 Hours.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onNavigateBulk}
            className="flex items-center gap-1 text-[#c5a059] hover:text-[#dfba73] font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-[#666666] hover:text-white p-0.5 cursor-pointer"
            aria-label="Close Announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
