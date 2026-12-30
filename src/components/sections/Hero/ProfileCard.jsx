import React from 'react';
import saifCutout from '../../../assets/saif-cutout.webp';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ProfileCard({ size = 'hero' }) {
  const { data } = usePortfolio();
  const { profile } = data;
  const portraitSrc = profile.photoUrl?.trim() || saifCutout;

  if (size === 'about') {
    return (
      <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-xs">
        <div
          className="absolute -inset-3 rounded-3xl blur-2xl opacity-35 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #38bdf8)' }}
        />
        <div className="glass-card relative rounded-2xl sm:rounded-3xl p-3 sm:p-4 space-y-3 sm:space-y-4">
          <div
            className="overflow-hidden rounded-xl sm:rounded-2xl border"
            style={{ borderColor: 'var(--border-accent)' }}
          >
            <img
              src={portraitSrc}
              alt={profile.displayName || profile.name}
              className="w-full h-52 sm:h-72 object-contain object-bottom"
            />
          </div>
          <div className="flex items-center justify-between gap-2 px-0.5 sm:px-1 min-w-0">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-extrabold truncate" style={{ color: 'var(--text-primary)' }}>
                {profile.displayName || profile.name}
              </p>
              <p className="text-[10px] sm:text-[11px] font-mono truncate" style={{ color: 'var(--accent-soft)' }}>
                {profile.degreeTag}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-400/25 text-[9px] sm:text-[10px] font-bold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center py-3 sm:py-6 px-2">
      {/* Ambient Radial Halo */}
      <div
        className="absolute w-48 h-48 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.75) 0%, rgba(56,189,248,0.28) 55%, transparent 75%)',
        }}
      />

      {/* Circular Glowing Portrait Frame */}
      <div className="relative w-48 h-48 min-[390px]:w-60 min-[390px]:h-60 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] xl:w-[376px] xl:h-[376px] rounded-full p-[3px] portrait-ring shrink-0">
        <div
          className="w-full h-full rounded-full overflow-hidden p-1.5"
          style={{ background: 'var(--bg-base)' }}
        >
          <img
            src={portraitSrc}
            alt={profile.displayName || profile.name}
            className="w-full h-full rounded-full object-contain object-bottom"
          />
        </div>

        {/* Floating Tech Badges */}
        <div
          className="animate-float absolute top-0 left-1 sm:left-3 px-2 sm:px-3 py-1 sm:py-2 rounded-xl sm:rounded-2xl border backdrop-blur-md shadow-xl flex items-center gap-1.5"
          style={{
            background: 'var(--bg-card-solid)',
            borderColor: 'rgba(56, 189, 248, 0.4)',
          }}
        >
          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center text-[10px] sm:text-xs font-black font-mono">
            ⚛
          </span>
          <span className="text-[11px] font-bold hidden sm:inline" style={{ color: 'var(--text-primary)' }}>
            React
          </span>
        </div>

        <div
          className="animate-float-slow absolute top-7 sm:top-14 right-0 sm:-right-5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border backdrop-blur-md shadow-xl"
          style={{
            background: 'var(--bg-card-solid)',
            borderColor: 'rgba(99, 102, 241, 0.45)',
          }}
        >
          <span className="text-[10px] sm:text-xs font-black font-mono text-indigo-400">TW</span>
        </div>

        <div
          className="animate-float absolute bottom-6 sm:bottom-12 right-0 sm:-right-5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border backdrop-blur-md shadow-xl"
          style={{
            background: 'var(--bg-card-solid)',
            borderColor: 'rgba(250, 204, 21, 0.45)',
          }}
        >
          <span className="text-[10px] sm:text-xs font-black font-mono text-amber-400">JS</span>
        </div>

        <div
          className="animate-float-slow absolute bottom-4 sm:bottom-8 left-0 sm:-left-5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border backdrop-blur-md shadow-xl"
          style={{
            background: 'var(--bg-card-solid)',
            borderColor: 'rgba(52, 211, 153, 0.4)',
          }}
        >
          <span className="text-[10px] sm:text-xs font-black font-mono text-emerald-400">DJ</span>
        </div>
      </div>
    </div>
  );
}