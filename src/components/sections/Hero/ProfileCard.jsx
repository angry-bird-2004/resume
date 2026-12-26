import React from 'react';
import { FileText, Copy, Sparkles, MapPin } from 'lucide-react';
import saifImage from '../../../assets/saif.jpg';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ProfileCard({ onOpenResume, onCopy }) {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <div className="bg-white neo-box rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-center relative">
      <img
        src={saifImage}
        alt={profile.displayName || profile.name}
        className="w-32 h-36 rounded-xl object-cover object-[center_20%] border-2 border-[#14171F] shrink-0"
      />
      <div className="space-y-2 flex-1 w-full">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-black text-[#14171F] leading-tight">
            {profile.name}
          </h2>
          <Sparkles className="w-4 h-4 text-[#E85D3F] shrink-0" />
        </div>
        <p className="text-[11px] font-mono font-bold text-[#2563EB] leading-snug">
          {profile.cardRole}
          <br />
          <span className="text-[#14171F]/70">{profile.degreeTag}</span>
        </p>
        <p className="text-[11px] font-mono text-[#14171F]/65 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#E85D3F] shrink-0" />
          <span className="truncate">{profile.location}</span>
        </p>
        <p className="text-[10px] font-mono font-bold text-[#14171F]/55">
          FAST DELIVERY · CLEAN CODE
        </p>
        <button
          type="button"
          onClick={onOpenResume}
          className="w-full py-2 px-3 rounded-lg bg-[#F6F5F0] hover:bg-[#DBEAFE] text-[#14171F] text-xs font-bold neo-btn flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-[#2563EB]" /> View Resume Summary
        </button>
        <button
          type="button"
          onClick={() => onCopy?.(profile.email, 'Email Address')}
          className="w-full py-2 px-3 rounded-lg bg-white hover:bg-[#F6F5F0] text-[#14171F] text-xs font-bold neo-btn flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" /> Quick Copy Email
        </button>
      </div>
    </div>
  );
}
