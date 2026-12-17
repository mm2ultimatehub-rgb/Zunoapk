import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { APP_SCREENSHOTS, COPY, Locale } from '../data/i18n';
import { useInViewReveal } from '../hooks/useInViewReveal';

interface AppScreenshotsGalleryProps {
  locale: Locale;
}

export function AppScreenshotsGallery({ locale }: AppScreenshotsGalleryProps) {
  const t = COPY[locale].gallery;
  const { ref, isVisible } = useInViewReveal<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [isStagePaused, setIsStagePaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = APP_SCREENSHOTS.length;
  const activeShot = APP_SCREENSHOTS[activeIndex];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  useEffect(() => {
    if (!autoCycle || isStagePaused || lightboxOpen) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoCycle, isStagePaused, lightboxOpen, count]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % count);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + count) % count);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, count]);

  const title = locale === 'tr' ? activeShot.titleTr : activeShot.titleEn;
  const subtitle = locale === 'tr' ? activeShot.subtitleTr : activeShot.subtitleEn;
  const desc = locale === 'tr' ? activeShot.descTr : activeShot.descEn;
  const highlights = locale === 'tr' ? activeShot.highlightsTr : activeShot.highlightsEn;

  return (
    <section
      id="ekranlar"
      ref={ref}
      className={`scroll-mt-16 relative overflow-hidden border-b border-white/[0.08] py-16 sm:py-24 zuno-reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: activeShot.accentHex, opacity: 0.1 }}
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[var(--zuno-accent)]">
              {t.sectionEyebrow}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.sectionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              {t.sectionDesc}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoCycle((prev) => !prev)}
              aria-pressed={autoCycle}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                autoCycle
                  ? 'border-[var(--zuno-accent)]/40 bg-[var(--zuno-accent-soft)] text-[var(--zuno-accent)]'
                  : 'border-white/10 bg-[#111317] text-zinc-300 hover:border-white/25'
              }`}
            >
              {autoCycle ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{autoCycle ? t.autoCycleOn : t.autoCycleOff}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveIndex(prevIndex)}
              aria-label={t.prevScreen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111317] text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(nextIndex)}
              aria-label={t.nextScreen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111317] text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive 3-Phone Fanned Stage */}
          <div
            className="relative flex min-h-[480px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1014] px-4 py-8 sm:min-h-[540px] lg:col-span-7"
            onMouseEnter={() => setIsStagePaused(true)}
            onMouseLeave={() => setIsStagePaused(false)}
          >
            {/* Left neighbor phone */}
            <button
              type="button"
              onClick={() => setActiveIndex(prevIndex)}
              aria-label={`${t.prevScreen}: ${
                locale === 'tr'
                  ? APP_SCREENSHOTS[prevIndex].titleTr
                  : APP_SCREENSHOTS[prevIndex].titleEn
              }`}
              className="hidden sm:block absolute left-6 z-10 w-[185px] -rotate-6 scale-[0.86] rounded-[28px] border border-white/10 bg-[#050608] p-1.5 opacity-55 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
            >
              <div className="overflow-hidden rounded-[22px] bg-black aspect-[9/20]">
                <img
                  src={APP_SCREENSHOTS[prevIndex].src}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </button>

            {/* Right neighbor phone */}
            <button
              type="button"
              onClick={() => setActiveIndex(nextIndex)}
              aria-label={`${t.nextScreen}: ${
                locale === 'tr'
                  ? APP_SCREENSHOTS[nextIndex].titleTr
                  : APP_SCREENSHOTS[nextIndex].titleEn
              }`}
              className="hidden sm:block absolute right-6 z-10 w-[185px] rotate-6 scale-[0.86] rounded-[28px] border border-white/10 bg-[#050608] p-1.5 opacity-55 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
            >
              <div className="overflow-hidden rounded-[22px] bg-black aspect-[9/20]">
                <img
                  src={APP_SCREENSHOTS[nextIndex].src}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </button>

            {/* Active center phone frame */}
            <div className="relative z-20 animate-zuno-float">
              <div
                className="relative w-[228px] sm:w-[244px] rounded-[34px] border p-2 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)] transition-colors duration-500 bg-[#090B0E]"
                style={{ borderColor: `${activeShot.accentHex}55` }}
              >
                <div className="overflow-hidden rounded-[26px] bg-black aspect-[9/20]">
                  <img
                    key={activeShot.id}
                    src={activeShot.src}
                    alt={`${title} — ${subtitle}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top animate-zuno-fade-up"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="mt-4 mx-auto flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-[#12161C]/95 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-all hover:border-[var(--zuno-accent)]/60 hover:text-[var(--zuno-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.zoomLabel}</span>
              </button>
            </div>
          </div>

          {/* Screen Details & Selector List */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div key={activeShot.id} className="animate-zuno-fade-up">
              <div className="flex items-center gap-2.5 font-mono text-xs tabular-nums text-zinc-400">
                <span style={{ color: activeShot.accentHex }}>
                  0{activeIndex + 1} / 0{count}
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{subtitle}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-zinc-50">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {desc}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-zinc-300">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: activeShot.accentHex }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
              role="tablist"
              aria-label={t.screenListLabel}
            >
              {APP_SCREENSHOTS.map((shot, idx) => {
                const isActive = idx === activeIndex;
                const itemTitle = locale === 'tr' ? shot.titleTr : shot.titleEn;
                const itemSub = locale === 'tr' ? shot.subtitleTr : shot.subtitleEn;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveIndex(idx);
                      setAutoCycle(false);
                    }}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                      isActive
                        ? 'border-[var(--zuno-accent)]/50 bg-[#151920] text-zinc-50'
                        : 'border-white/[0.07] bg-[#101216] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="font-mono text-xs tabular-nums shrink-0"
                        style={{ color: isActive ? shot.accentHex : undefined }}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-inherit">
                          {itemTitle}
                        </p>
                        <p className="truncate text-[11px] text-zinc-500">
                          {itemSub}
                        </p>
                      </div>
                    </div>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: shot.accentHex }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal for crisp inspection */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-zuno-fade-up"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs" style={{ color: activeShot.accentHex }}>
                  0{activeIndex + 1} / 0{count} · {subtitle}
                </p>
                <h4 className="font-display text-lg font-semibold text-white">{title}</h4>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t.closeLightbox}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#12151A] text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setActiveIndex(prevIndex)}
                aria-label={t.prevScreen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#12151A] text-zinc-200 transition-colors hover:border-[var(--zuno-accent)] hover:text-[var(--zuno-accent)]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="overflow-hidden rounded-[28px] border border-white/15 bg-black shadow-2xl">
                <img
                  src={activeShot.src}
                  alt={`${title} — ${subtitle}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(nextIndex)}
                aria-label={t.nextScreen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#12151A] text-zinc-200 transition-colors hover:border-[var(--zuno-accent)] hover:text-[var(--zuno-accent)]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
