import React, { useState, useRef, useEffect } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  BookOpen,
  X,
  Maximize2,
} from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';

const BOOK_COVER_STYLE = {
  width: 'min(22rem, calc(100vw - 1.5rem))',
  height: '26rem',
};

const BOOK_SPREAD_STYLE = {
  width: 'min(56rem, calc(100vw - 1.5rem))',
};

const getCertImage = (cert) =>
  (
    cert?.image ||
    cert?.certificateImage ||
    cert?.previewUrl ||
    cert?.imageUrl ||
    ''
  ).trim();

function AdaptiveCertFrame({ src, alt, compact = false, onOpen }) {
  const [ratio, setRatio] = useState(4 / 3);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    setRatio(4 / 3);
  }, [src]);

  if (!src || failed) return null;

  const clampedRatio = Math.min(16 / 9, Math.max(3 / 4, ratio));

  return (
    <div
      className={`relative z-10 w-full flex items-center justify-center ${
        compact ? 'my-1' : 'my-2'
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        title="Open full certificate"
        className="group relative overflow-hidden rounded-xl border border-rose-900/25 bg-[#ebe0cc]/85 shadow-sm cursor-pointer transition-transform active:scale-[0.99]"
        style={{
          aspectRatio: String(clampedRatio),
          width: clampedRatio >= 1 ? 'min(100%, 24rem)' : 'auto',
          height: clampedRatio < 1 ? (compact ? '11rem' : '14.5rem') : 'auto',
          maxHeight: compact ? '12.5rem' : '16rem',
          maxWidth: '100%',
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="eager"
          onLoad={(e) => {
            const { naturalWidth, naturalHeight } = e.currentTarget;
            if (naturalWidth > 0 && naturalHeight > 0) {
              setRatio(naturalWidth / naturalHeight);
            }
          }}
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 text-amber-100 text-[10px] font-mono font-semibold opacity-90 group-hover:opacity-100">
          <Maximize2 className="w-3 h-3" /> Zoom
        </span>
      </button>
    </div>
  );
}

export default function Certificates() {
  const { data } = usePortfolio();
  const { profile, certificates = [] } = data;

  const [page, setPage] = useState(0); // 0 = closed cover, 1..N = open book
  const [flipState, setFlipState] = useState(null);
  const [isOpening, setIsOpening] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const touchStartRef = useRef({ x: 0, y: 0 });
  const flipTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  if (certificates.length === 0) return null;

  const total = certificates.length;
  const current = page > 0 ? certificates[page - 1] : null;
  const currentImage = getCertImage(current);

  const go = (nextPage, dir) => {
    const clamped = Math.max(0, Math.min(total, nextPage));
    if (clamped === page || flipState) return;

    const resolvedDir = dir || (clamped > page ? 'next' : 'prev');

    if (page === 0 && clamped > 0) {
      setIsOpening(true);
      setPage(clamped);
      flipTimerRef.current = setTimeout(() => setIsOpening(false), 480);
      return;
    }

    const outgoingCert = page > 0 ? certificates[page - 1] : null;
    const outgoingPageNum = page;

    setFlipState({
      dir: resolvedDir,
      cert: outgoingCert,
      pageNum: outgoingPageNum,
      key: Date.now(),
    });
    setPage(clamped);

    flipTimerRef.current = setTimeout(() => {
      setFlipState(null);
    }, 560);
  };

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e, axis = 'both') => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;

    if (axis === 'vertical' || Math.abs(dy) > Math.abs(dx) * 1.25) {
      if (Math.abs(dy) > 42) {
        if (dy < 0 && page < total) go(page + 1, 'next');
        if (dy > 0 && page > 0) go(page - 1, 'prev');
      }
      return;
    }

    if (Math.abs(dx) > 42) {
      if (dx < 0 && page < total) go(page + 1, 'next');
      if (dx > 0 && page > 0) go(page - 1, 'prev');
    }
  };

  return (
    <section
      id="certificates"
      className="py-14 sm:py-20 scroll-mt-16 sm:scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Certificates"
          title="Courses & Certifications"
          subtitle="Open the book and flip pages through verified courses, workshops, and milestones."
        />

        <ScrollReveal variant="scale" duration={680}>
          {/* MOBILE (< md): Vertical Hardcover Book & Adaptive Vertical Spread */}
          <div
            className="md:hidden book-stage flex flex-col items-center justify-center pb-14 min-w-0 select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleTouchEnd(e, 'vertical')}
          >
            {page === 0 ? (
              <button
                type="button"
                onClick={() => go(1, 'next')}
                aria-label="Open vertical certificates book"
                style={{
                  ...BOOK_COVER_STYLE,
                  background:
                    'linear-gradient(180deg, #5c0914 0 1.15rem, #2e050b 1.15rem 1.3rem, transparent 1.3rem), linear-gradient(160deg, #b3172b, #6d0d1a)',
                  borderColor: 'rgba(230, 192, 122, 0.38)',
                  boxShadow:
                    '0 24px 54px -18px rgba(0,0,0,0.8), 0 0 36px -18px rgba(216, 24, 47, 0.6)',
                }}
                className="book-cover-vertical relative rounded-b-2xl rounded-t-md pt-9 pb-5 px-5 text-center cursor-pointer border"
              >
                <div className="h-full rounded-xl border border-amber-300/45 outline outline-1 outline-amber-300/20 -outline-offset-6 flex flex-col items-center justify-center gap-4 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-300/15 border border-amber-300/35 text-amber-200 flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-violet-200/85 truncate max-w-full">
                    {profile.displayName || profile.name}
                  </p>
                  <h3 className="text-3xl font-black uppercase tracking-tight text-amber-200 leading-tight">
                    Certificates
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
                    <BookOpen className="w-3 h-3 shrink-0" /> Tap to Open
                  </span>
                </div>
              </button>
            ) : (
              <div
                style={{
                  ...BOOK_SPREAD_STYLE,
                  borderColor: '#7d0d1b',
                  boxShadow: '0 26px 62px -18px rgba(0,0,0,0.82)',
                }}
                className={`book-spread relative flex flex-col rounded-2xl overflow-hidden border-[6px] shadow-2xl min-w-0 ${
                  isOpening ? 'animate-book-open-vertical' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => go(0, 'prev')}
                  aria-label="Close certificates book"
                  className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-rose-950/15 hover:bg-rose-950/25 border border-rose-900/20 text-rose-950 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Top Page */}
                <div
                  key={`v-top-${page}`}
                  className="page-settle relative px-5 pt-7 pb-6 flex flex-col items-center justify-center text-center gap-2 overflow-hidden"
                  style={{
                    background: 'linear-gradient(180deg, #f5eddf 80%, #dfd3be 100%)',
                    color: '#241a16',
                  }}
                >
                  <span className="px-3 py-1 rounded-full bg-rose-900/10 border border-rose-900/25 text-rose-900 text-[10px] font-mono font-bold uppercase tracking-widest max-w-[85%] truncate">
                    {current.type}
                  </span>
                  <p className="text-5xl font-black tracking-tight text-rose-900 leading-none tabular-nums">
                    {current.year || '—'}
                  </p>
                  {current.issuer && (
                    <p className="text-xs font-mono font-semibold text-slate-700 break-words">
                      {current.issuer}
                    </p>
                  )}
                  <AdaptiveCertFrame
                    src={currentImage}
                    alt={current.title}
                    compact
                    onOpen={() => setLightboxOpen(true)}
                  />
                </div>

                {/* Spine Crease Between Pages */}
                <div
                  aria-hidden="true"
                  className="book-spine-crease-y h-3.5 w-full shrink-0 z-20"
                />

                {/* Bottom Page */}
                <div
                  key={`v-bottom-${page}`}
                  aria-live="polite"
                  className="page-settle relative px-5 pt-5 pb-6 flex flex-col justify-center gap-2.5 overflow-hidden"
                  style={{
                    background: 'linear-gradient(180deg, #dfd3be 0%, #f5eddf 18%)',
                    color: '#241a16',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xl font-black font-mono text-rose-900 tabular-nums">
                      {String(page).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2">
                      {currentImage && (
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-950/12 hover:bg-rose-950/20 text-rose-950 text-[10px] font-mono font-bold cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3" /> View Cert
                        </button>
                      )}
                      <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider">
                        Swipe up/down
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-extrabold leading-snug text-slate-900 break-words">
                    {current.title}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 break-words">
                    {current.description}
                  </p>

                  {current.tags?.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {current.tags.map((tag, idx) => (
                        <span
                          key={`${tag}-${idx}`}
                          className="px-2.5 py-0.5 rounded-full border border-rose-900/20 bg-white/85 text-rose-950 text-[10px] font-mono font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {flipState?.cert && (
                  <div
                    key={flipState.key}
                    aria-hidden="true"
                    className={`flex flex-col justify-center gap-2 p-6 absolute inset-x-0 h-1/2 z-20 pointer-events-none overflow-hidden ${
                      flipState.dir === 'next'
                        ? 'bottom-0 flip-leaf-down rounded-b-xl'
                        : 'top-0 flip-leaf-up rounded-t-xl'
                    }`}
                    style={{
                      background:
                        flipState.dir === 'next'
                          ? 'linear-gradient(180deg, #dfd3be 0%, #f5eddf 20%)'
                          : 'linear-gradient(180deg, #f5eddf 80%, #dfd3be 100%)',
                      color: '#241a16',
                    }}
                  >
                    <span className="relative z-10 text-lg font-black font-mono text-rose-900 tabular-nums">
                      {String(flipState.pageNum).padStart(2, '0')}
                    </span>
                    <h4 className="relative z-10 text-base font-extrabold text-slate-900 line-clamp-1">
                      {flipState.cert.title}
                    </h4>
                    <p className="relative z-10 text-xs text-slate-600 line-clamp-2">
                      {flipState.cert.description}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-center gap-4 mt-5 font-mono text-xs">
              <button
                type="button"
                disabled={page === 0 || Boolean(flipState)}
                onClick={() => go(page - 1, 'prev')}
                className="btn-secondary min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl font-bold cursor-pointer"
              >
                <ChevronUp className="w-4 h-4 shrink-0" />
                <span>Prev</span>
              </button>
              <span className="min-w-[4rem] text-center font-bold tabular-nums">
                {page} / {total}
              </span>
              <button
                type="button"
                disabled={page === total || Boolean(flipState)}
                onClick={() => go(page + 1, 'next')}
                className="btn-primary min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl font-bold cursor-pointer"
              >
                <span>{page === 0 ? 'Open' : 'Next'}</span>
                <ChevronDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* TABLET / DESKTOP (md+): Horizontal 3D Hardcover Book & Adaptive Spread */}
          <div
            className="hidden md:flex book-stage flex-col items-center justify-center min-h-[27rem] min-w-0 select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleTouchEnd(e, 'horizontal')}
          >
            {page === 0 ? (
              <button
                type="button"
                onClick={() => go(1, 'next')}
                aria-label="Open certificates book"
                style={{
                  ...BOOK_COVER_STYLE,
                  background:
                    'linear-gradient(90deg, #5c0914 0 1.2rem, #2e050b 1.2rem 1.35rem, transparent 1.35rem), linear-gradient(140deg, #b3172b, #6d0d1a)',
                  borderColor: 'rgba(230, 192, 122, 0.38)',
                  boxShadow:
                    '0 26px 60px -18px rgba(0,0,0,0.78), 0 0 38px -18px rgba(216, 24, 47, 0.58)',
                }}
                className="book-cover relative rounded-r-2xl rounded-l-md p-5 pl-10 text-center cursor-pointer border"
              >
                <div className="h-full rounded-xl border border-amber-300/45 outline outline-1 outline-amber-300/20 -outline-offset-6 flex flex-col items-center justify-center gap-4 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-300/15 border border-amber-300/35 text-amber-200 flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-violet-200/85 truncate max-w-full">
                    {profile.displayName || profile.name}
                  </p>
                  <h3 className="text-3xl font-black uppercase tracking-tight text-amber-200">
                    Certificates
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
                    <BookOpen className="w-3 h-3" /> Click to Open
                  </span>
                </div>
              </button>
            ) : (
              <div
                style={{
                  ...BOOK_SPREAD_STYLE,
                  borderColor: '#7d0d1b',
                  boxShadow: '0 28px 68px -18px rgba(0,0,0,0.8)',
                }}
                className={`book-spread relative grid grid-cols-2 rounded-2xl overflow-hidden border-[6px] shadow-2xl min-w-0 ${
                  isOpening ? 'animate-book-open' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="book-spine-crease absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-20"
                />

                <button
                  type="button"
                  onClick={() => go(0, 'prev')}
                  aria-label="Close certificates book"
                  className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-rose-950/15 hover:bg-rose-950/25 border border-rose-900/20 text-rose-950 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left Page */}
                <div
                  key={`left-${page}`}
                  className="page-settle relative p-8 flex flex-col items-center justify-center text-center gap-3 min-w-0 min-h-[26rem] overflow-hidden"
                  style={{
                    background: 'linear-gradient(90deg, #f5eddf 82%, #d9cbb4 100%)',
                    color: '#241a16',
                  }}
                >
                  <span className="px-3 py-1 rounded-full bg-rose-900/10 border border-rose-900/25 text-rose-900 text-[10px] font-mono font-bold uppercase tracking-widest">
                    {current.type}
                  </span>
                  <p className="text-6xl font-black tracking-tight text-rose-900 leading-none tabular-nums">
                    {current.year || '—'}
                  </p>
                  {current.issuer && (
                    <p className="text-xs font-mono font-semibold text-slate-700">
                      {current.issuer}
                    </p>
                  )}
                  <AdaptiveCertFrame
                    src={currentImage}
                    alt={current.title}
                    onOpen={() => setLightboxOpen(true)}
                  />
                </div>

                {/* Right Page */}
                <div
                  key={`right-${page}`}
                  aria-live="polite"
                  className="page-settle relative p-8 flex flex-col justify-center gap-3 min-w-0 min-h-[26rem] overflow-hidden"
                  style={{
                    background: 'linear-gradient(90deg, #d9cbb4 0%, #f5eddf 14%)',
                    color: '#241a16',
                  }}
                >
                  <div className="flex items-center justify-between gap-3 pr-8">
                    <span className="text-2xl font-black font-mono text-rose-900 tabular-nums">
                      {String(page).padStart(2, '0')}
                    </span>
                    {currentImage && (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-950/12 hover:bg-rose-950/20 text-rose-950 text-[11px] font-mono font-bold cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" /> View Certificate
                      </button>
                    )}
                  </div>

                  <h3 className="text-2xl font-extrabold leading-snug text-slate-900">
                    {current.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {current.description}
                  </p>
                  {current.tags?.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <p className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-600">
                        Topics Covered
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {current.tags.map((tag, idx) => (
                          <span
                            key={`${tag}-${idx}`}
                            className="px-2.5 py-1 rounded-full border border-rose-900/20 bg-white/85 text-rose-950 text-[11px] font-mono font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {flipState?.cert && (
                  <div
                    key={flipState.key}
                    aria-hidden="true"
                    className={`flex flex-col justify-center gap-2.5 p-10 absolute top-0 bottom-0 w-1/2 z-20 pointer-events-none overflow-hidden ${
                      flipState.dir === 'next'
                        ? 'right-0 flip-leaf-next rounded-r-xl'
                        : 'left-0 flip-leaf-prev rounded-l-xl'
                    }`}
                    style={{
                      background:
                        flipState.dir === 'next'
                          ? 'linear-gradient(90deg, #d9cbb4 0%, #f5eddf 16%)'
                          : 'linear-gradient(90deg, #f5eddf 84%, #d9cbb4 100%)',
                      color: '#241a16',
                    }}
                  >
                    <span className="relative z-10 text-xl font-black font-mono text-rose-900 tabular-nums">
                      {String(flipState.pageNum).padStart(2, '0')}
                    </span>
                    <h4 className="relative z-10 text-xl font-extrabold text-slate-900 line-clamp-2">
                      {flipState.cert.title}
                    </h4>
                    <p className="relative z-10 text-xs text-slate-600 line-clamp-3">
                      {flipState.cert.description}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-center gap-5 mt-5 font-mono text-xs">
              <button
                type="button"
                disabled={page === 0 || Boolean(flipState)}
                onClick={() => go(page - 1, 'prev')}
                className="btn-secondary min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <span className="min-w-[4rem] text-center font-bold tabular-nums">
                {page} / {total}
              </span>
              <button
                type="button"
                disabled={page === total || Boolean(flipState)}
                onClick={() => go(page + 1, 'next')}
                className="btn-primary min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold cursor-pointer"
              >
                {page === 0 ? 'Open' : 'Next'} <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Full-Resolution Certificate Lightbox */}
      {lightboxOpen && current && currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden border shadow-2xl"
            style={{
              background: 'var(--bg-card-solid)',
              borderColor: 'var(--border-accent)',
            }}
          >
            <div
              className="flex items-center justify-between gap-3 px-4 py-3 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="min-w-0">
                <h4 className="font-bold text-sm truncate">{current.title}</h4>
                <p
                  className="text-[11px] font-mono truncate"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {current.issuer || 'Certificate'} · {current.year || ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close certificate preview"
                className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 sm:p-5 bg-black/40 flex items-center justify-center max-h-[80dvh] overflow-auto">
              <img
                src={currentImage}
                alt={current.title}
                className="max-w-full max-h-[72dvh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}