import { useId, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { COPY, Locale } from '../data/i18n';
import { useInViewReveal } from '../hooks/useInViewReveal';
import { clampEqGain, EQ_BANDS_HZ, EQ_PRESETS } from '../utils/zunoRelease';
import { ThemeSeedId, ZUNO_THEME_PALETTES, ZunoThemePalette } from '../utils/zunoTheme';

interface FeatureBentoProps {
  locale: Locale;
  eqGains: [number, number, number, number, number];
  activePreset: string;
  onSelectPreset: (presetId: string) => void;
  onChangeBand: (index: number, value: number) => void;
  themeSeed: ThemeSeedId;
  onSelectThemeSeed: (seed: ThemeSeedId) => void;
  palette: ZunoThemePalette;
}

export function FeatureBento({
  locale,
  eqGains,
  activePreset,
  onSelectPreset,
  onChangeBand,
  themeSeed,
  onSelectThemeSeed,
  palette,
}: FeatureBentoProps) {
  const t = COPY[locale].features;
  const { ref, isVisible } = useInViewReveal<HTMLElement>();
  const gradId = useId();
  const [speed, setSpeed] = useState<'0.85x' | '1.0x' | '1.15x' | '1.25x'>('1.0x');
  const [crossfade, setCrossfade] = useState<'0s' | '3s' | '6s'>('3s');

  const formatHz = (hz: number) =>
    hz >= 1000 ? `${(hz / 1000).toFixed(1).replace('.0', '')} kHz` : `${hz} Hz`;

  const pts = eqGains.map((gain, index) => ({
    x: 40 + index * 110,
    y: 62 - (gain / 12) * 44,
  }));

  const curvePoints = pts.map((p) => `${p.x},${p.y.toFixed(1)}`).join(' ');
  const areaPoints = `40,118 ${curvePoints} 480,118`;

  const seedOptions: Array<{ id: ThemeSeedId; swatch?: string }> = [
    { id: 'auto' },
    { id: 'aqua', swatch: ZUNO_THEME_PALETTES.aqua.accent },
    { id: 'amber', swatch: ZUNO_THEME_PALETTES.amber.accent },
    { id: 'sage', swatch: ZUNO_THEME_PALETTES.sage.accent },
    { id: 'lavender', swatch: ZUNO_THEME_PALETTES.lavender.accent },
  ];

  return (
    <section
      id="ozellikler"
      ref={ref}
      className={`scroll-mt-16 border-b border-white/[0.08] py-16 sm:py-20 zuno-reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            {t.sectionDesc}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            id="ekolayzir"
            className="scroll-mt-24 rounded-2xl border border-white/[0.09] bg-[#111317] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-semibold text-zinc-50">
                  {t.eqTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.eqDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPreset('flat')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#181B20] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.resetEq}</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.eqTitle}>
              {EQ_PRESETS.map((preset) => {
                const label = t.presets[preset.id as keyof typeof t.presets];
                const isActive = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectPreset(preset.id)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                      isActive
                        ? 'bg-[var(--zuno-accent)] text-[var(--zuno-accent-ink)] font-semibold'
                        : 'border border-white/10 bg-[#181B20] text-zinc-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-6">
              <svg
                viewBox="0 0 520 120"
                className="h-28 w-full"
                role="img"
                aria-label="5-band equalizer response curve"
              >
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette.accent} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="20" y1="62" x2="500" y2="62" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
                <line x1="20" y1="22" x2="500" y2="22" stroke="rgba(255,255,255,0.05)" />
                <line x1="20" y1="102" x2="500" y2="102" stroke="rgba(255,255,255,0.05)" />
                <polygon fill={`url(#${gradId})`} points={areaPoints} className="transition-all duration-300" />
                <polyline
                  fill="none"
                  stroke={palette.accent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={curvePoints}
                  className="transition-all duration-300"
                />
                {pts.map((p, idx) => (
                  <g key={idx}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="9"
                      fill={palette.accent}
                      fillOpacity="0.16"
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="4.5"
                      fill={palette.accent}
                      className="transition-all duration-300"
                    />
                  </g>
                ))}
              </svg>

              <div className="mt-5 grid grid-cols-5 gap-2 sm:gap-4">
                {EQ_BANDS_HZ.map((hz, idx) => {
                  const gain = eqGains[idx];
                  const sliderId = `eq-band-${hz}`;
                  return (
                    <div key={hz} className="flex flex-col items-center gap-2">
                      <span className="font-mono text-[11px] sm:text-xs tabular-nums text-[var(--zuno-accent)]">
                        {gain > 0 ? `+${gain.toFixed(1)}` : gain.toFixed(1)} dB
                      </span>
                      <label htmlFor={sliderId} className="sr-only">
                        {formatHz(hz)}
                      </label>
                      <input
                        id={sliderId}
                        type="range"
                        min={-12}
                        max={12}
                        step={0.5}
                        value={gain}
                        onChange={(e) => onChangeBand(idx, clampEqGain(Number(e.target.value)))}
                        className="zuno-vertical-slider"
                      />
                      <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                        {formatHz(hz)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-zinc-400">{t.speedLabel}</span>
                  <div className="flex items-center gap-1" role="group" aria-label={t.speedLabel}>
                    {(['0.85x', '1.0x', '1.15x', '1.25x'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSpeed(opt)}
                        aria-pressed={speed === opt}
                        className={`min-h-[34px] rounded-md px-2.5 font-mono text-xs tabular-nums transition-colors ${
                          speed === opt
                            ? 'bg-[var(--zuno-accent)] font-semibold text-[var(--zuno-accent-ink)]'
                            : 'border border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-zinc-400">{t.crossfadeLabel}</span>
                  <div className="flex items-center gap-1" role="group" aria-label={t.crossfadeLabel}>
                    {(['0s', '3s', '6s'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setCrossfade(opt)}
                        aria-pressed={crossfade === opt}
                        className={`min-h-[34px] rounded-md px-2.5 font-mono text-xs tabular-nums transition-colors ${
                          crossfade === opt
                            ? 'bg-[var(--zuno-accent)] font-semibold text-[var(--zuno-accent-ink)]'
                            : 'border border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <article className="rounded-2xl border border-white/[0.09] bg-[#111317] p-6">
              <h3 className="font-display text-lg font-semibold text-zinc-100">
                {t.themeStudioTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {t.themeStudioDesc}
              </p>

              <div
                className="mt-5 flex flex-wrap gap-2"
                role="group"
                aria-label={t.themeStudioTitle}
              >
                {seedOptions.map((opt) => {
                  const isActive = themeSeed === opt.id;
                  const label = t.themeSeeds[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectThemeSeed(opt.id)}
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                        isActive
                          ? 'bg-[var(--zuno-accent)] font-semibold text-[var(--zuno-accent-ink)]'
                          : 'border border-white/10 bg-[#181B20] text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {opt.swatch && (
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full border border-black/30"
                          style={{ backgroundColor: opt.swatch }}
                        />
                      )}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </article>

            {t.items.map((item) => (
              <article
                key={item.title}
                className="flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111317] p-6"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.desc}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-xs text-zinc-400">
                  {item.stat}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
