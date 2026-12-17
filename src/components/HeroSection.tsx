import { useEffect, useId, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Music,
  Pause,
  Play,
  Shapes,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COPY, DEMO_TRACKS, Locale } from '../data/i18n';
import { ambientAudio } from '../utils/audioPreview';
import {
  formatDuration,
  ZUNO_APK_URL,
  ZUNO_ICON_STORE_URL,
  ZUNO_REPO_URL,
} from '../utils/zunoRelease';
import { ZunoThemePalette } from '../utils/zunoTheme';
import { buildWavySeekPath, getInterpolatedOrganicPath } from '../utils/zunoVisuals';

interface HeroSectionProps {
  locale: Locale;
  eqGains: [number, number, number, number, number];
  trackIndex: number;
  onChangeTrack: (index: number) => void;
  palette: ZunoThemePalette;
}

export function HeroSection({
  locale,
  eqGains,
  trackIndex,
  onChangeTrack,
  palette,
}: HeroSectionProps) {
  const t = COPY[locale].hero;
  const clipId = useId();
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(48);
  const [shapeProgress, setShapeProgress] = useState(0.35);
  const [wavePhase, setWavePhase] = useState(0);
  const [playerTab, setPlayerTab] = useState<'cover' | 'lyrics' | 'aod'>('cover');
  const [coverFailedMap, setCoverFailedMap] = useState<Record<string, boolean>>({});

  const activeTrack = DEMO_TRACKS[trackIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const secTimer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);

    const animTimer = window.setInterval(() => {
      setShapeProgress((prev) => (prev + 0.018) % 6);
      setWavePhase((prev) => (prev + 0.22) % (Math.PI * 2));
    }, 75);

    return () => {
      window.clearInterval(secTimer);
      window.clearInterval(animTimer);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    if (elapsedSec >= activeTrack.durationSec) {
      setElapsedSec(0);
      onChangeTrack((trackIndex + 1) % DEMO_TRACKS.length);
    }
  }, [isPlaying, elapsedSec, activeTrack.durationSec, trackIndex, onChangeTrack]);

  useEffect(() => {
    if (isPlaying && audioEnabled) {
      ambientAudio.start(activeTrack.freqs);
      ambientAudio.updateEqTone(eqGains[0], eqGains[4]);
    } else {
      ambientAudio.stop();
    }
    return () => {
      ambientAudio.stop();
    };
  }, [isPlaying, audioEnabled, activeTrack]);

  useEffect(() => {
    if (isPlaying && audioEnabled) {
      ambientAudio.updateEqTone(eqGains[0], eqGains[4]);
    }
  }, [eqGains, isPlaying, audioEnabled]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(ZUNO_APK_URL);
    } catch {
      // Clipboard API may be restricted in non-HTTPS or headless contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 3000);
  };

  const handleSelectTrack = (nextIdx: number) => {
    onChangeTrack((nextIdx + DEMO_TRACKS.length) % DEMO_TRACKS.length);
    setElapsedSec(0);
    setShapeProgress((prev) => (prev + 1) % 6);
  };

  const progressFraction = Math.min(1, elapsedSec / activeTrack.durationSec);
  const svgSize = 204;
  const coverPath = getInterpolatedOrganicPath(shapeProgress, svgSize, 1);
  const pulseOuterPath = getInterpolatedOrganicPath(
    shapeProgress,
    svgSize,
    isPlaying ? 1.075 : 1.045,
    isPlaying ? 0.024 : 0.008
  );
  const pulseInnerPath = getInterpolatedOrganicPath(
    shapeProgress,
    svgSize,
    isPlaying ? 1.032 : 1.02,
    isPlaying ? 0.012 : 0.004
  );

  const wavy = buildWavySeekPath(progressFraction, wavePhase, isPlaying, 360, 44);

  const activeLyricIndex = activeTrack.lyrics.reduce((bestIdx, line, idx) => {
    return elapsedSec >= line.timeSec ? idx : bestIdx;
  }, 0);

  return (
    <section className="relative border-b border-white/[0.08] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-wide text-[var(--zuno-accent)] transition-colors duration-300">
              <span className="whitespace-nowrap">{t.metaVersion}</span>
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-zinc-300">
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{t.metaPackage}</span>
              </span>
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-zinc-400">
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{t.metaTech}</span>
              </span>
            </div>

            <h1
              className="mt-5 max-w-xl font-display font-bold tracking-[-0.03em] text-zinc-50 leading-[1.06]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              {t.headline}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-[17px]">
              {t.subheadline}
            </p>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={ZUNO_APK_URL}
                download="app-gms-mobile-arm64-release.apk"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[var(--zuno-accent)] px-6 py-3 text-sm font-semibold text-[var(--zuno-accent-ink)] transition-colors duration-200 hover:bg-[var(--zuno-accent-hover)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0D]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.primaryCta}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/15 bg-[#111317] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-white/25 hover:bg-[#171A20] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--zuno-accent)]" aria-hidden="true" />
                    <span className="text-[var(--zuno-accent)]">{t.copiedLink}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{t.copyLink}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              {t.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono text-base font-medium tabular-nums text-zinc-100 sm:text-lg">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-400">
              <a
                href={ZUNO_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-zinc-300 underline-offset-4 hover:text-[var(--zuno-accent)] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t.githubLink}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={ZUNO_ICON_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-zinc-300 underline-offset-4 hover:text-[var(--zuno-accent)] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t.iconStoreLink}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            className={`relative flex h-full min-h-[510px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-5 transition-colors duration-500 sm:p-6 ${
              playerTab === 'aod' ? 'bg-black' : 'bg-[#111317]'
            }`}
          >
            {playerTab !== 'aod' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 24%, ${palette.accent}24 0%, transparent 64%)`,
                }}
              />
            )}

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 rounded-full blur-3xl transition-colors duration-500 ${
                playerTab === 'aod'
                  ? '-translate-x-1/2 -translate-y-1/2 opacity-5'
                  : isPlaying
                  ? 'animate-zuno-halo'
                  : '-translate-x-1/2 -translate-y-1/2 opacity-10'
              }`}
              style={{ backgroundColor: palette.accent }}
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
              <div
                className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A0B0D] p-1"
                role="tablist"
                aria-label="Oynatıcı görünümü"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={playerTab === 'cover'}
                  onClick={() => setPlayerTab('cover')}
                  className={`min-h-[34px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    playerTab === 'cover'
                      ? 'bg-[var(--zuno-accent)] text-[var(--zuno-accent-ink)] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.playerTabCover}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={playerTab === 'lyrics'}
                  onClick={() => setPlayerTab('lyrics')}
                  className={`min-h-[34px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    playerTab === 'lyrics'
                      ? 'bg-[var(--zuno-accent)] text-[var(--zuno-accent-ink)] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.playerTabLyrics}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={playerTab === 'aod'}
                  onClick={() => setPlayerTab('aod')}
                  className={`min-h-[34px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    playerTab === 'aod'
                      ? 'bg-[var(--zuno-accent)] text-[var(--zuno-accent-ink)] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.playerTabAod}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {playerTab === 'cover' && (
                  <button
                    type="button"
                    onClick={() => setShapeProgress((prev) => (prev + 1) % 6)}
                    aria-label={t.morphShapeLabel}
                    title={t.morphShapeLabel}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0B0D] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[var(--zuno-accent)]/60 hover:text-[var(--zuno-accent)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                  >
                    <Shapes className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.morphShapeLabel}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setAudioEnabled((prev) => !prev)}
                  aria-pressed={audioEnabled}
                  aria-label={audioEnabled ? t.muteAudioLabel : t.enableAudioLabel}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0B0D] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[var(--zuno-accent)]/60 hover:text-[var(--zuno-accent)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                >
                  {audioEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-[var(--zuno-accent)]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  )}
                  <span>{audioEnabled ? t.audioHintOn : t.audioHintOff}</span>
                </button>
              </div>
            </div>

            {playerTab === 'cover' && (
              <div
                key={activeTrack.id}
                className="relative z-10 my-4 flex flex-col items-center justify-center animate-zuno-fade-up"
              >
                <div className="relative h-[204px] w-[204px]">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-3 rounded-full border border-dashed transition-opacity duration-500 ${
                      isPlaying ? 'animate-zuno-spin-slow opacity-35' : 'opacity-10'
                    }`}
                    style={{ borderColor: palette.accent }}
                  />
                  <svg
                    viewBox={`0 0 ${svgSize} ${svgSize}`}
                    className={`h-full w-full overflow-visible transition-transform duration-500 ${
                      isPlaying ? 'scale-[1.02]' : 'scale-100'
                    }`}
                    role="img"
                    aria-label={`${activeTrack.title} — ${activeTrack.album}`}
                  >
                    <defs>
                      <clipPath id={clipId}>
                        <path d={coverPath} />
                      </clipPath>
                    </defs>

                    <path
                      d={pulseOuterPath}
                      fill="none"
                      stroke={palette.accent}
                      strokeOpacity={isPlaying ? 0.5 : 0.22}
                      strokeWidth="1.25"
                    />
                    <path
                      d={pulseInnerPath}
                      fill="none"
                      stroke="#E6EAEE"
                      strokeOpacity={isPlaying ? 0.6 : 0.26}
                      strokeWidth="1"
                    />

                    {!coverFailedMap[activeTrack.id] ? (
                      <image
                        href={activeTrack.coverUrl}
                        x={activeTrack.id === 'solstice' ? -18 : 0}
                        y={activeTrack.id === 'solstice' ? -18 : 0}
                        width={activeTrack.id === 'solstice' ? svgSize + 36 : svgSize}
                        height={activeTrack.id === 'solstice' ? svgSize + 36 : svgSize}
                        preserveAspectRatio="xMidYMid slice"
                        clipPath={`url(#${clipId})`}
                        onError={() =>
                          setCoverFailedMap((prev) => ({ ...prev, [activeTrack.id]: true }))
                        }
                      />
                    ) : (
                      <g clipPath={`url(#${clipId})`}>
                        <rect width={svgSize} height={svgSize} fill="#181C22" />
                        <Music x="86" y="86" width="32" height="32" color={palette.accent} />
                      </g>
                    )}

                    <path
                      d={coverPath}
                      fill="none"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => setPlayerTab('lyrics')}
                  className="mt-3 rounded-md px-3 py-1 text-center transition-colors hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                  title={t.playerTabLyrics}
                >
                  <span
                    className="block font-display text-xs font-medium tracking-tight"
                    style={{ color: palette.accent }}
                  >
                    {activeTrack.lyrics[activeLyricIndex]?.original}
                  </span>
                </button>

                <div className="mt-2 flex items-center justify-center gap-2.5 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-2">
                      <p className="font-display text-lg font-semibold text-zinc-50">
                        {activeTrack.title}
                      </p>
                      {isPlaying && (
                        <span className="inline-flex h-3.5 items-end gap-0.5" aria-hidden="true">
                          <span
                            className="zuno-eq-bar w-0.5 h-3.5 rounded-full"
                            style={{ backgroundColor: palette.accent, animationDelay: '0ms' }}
                          />
                          <span
                            className="zuno-eq-bar w-0.5 h-3.5 rounded-full"
                            style={{ backgroundColor: palette.accent, animationDelay: '180ms' }}
                          />
                          <span
                            className="zuno-eq-bar w-0.5 h-3.5 rounded-full"
                            style={{ backgroundColor: palette.accent, animationDelay: '340ms' }}
                          />
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-zinc-400">
                      {activeTrack.artist} · {activeTrack.album}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {playerTab === 'lyrics' && (
              <div
                className="relative z-10 my-5 flex min-h-[252px] flex-col justify-center gap-3 px-1 sm:px-3"
                aria-label={t.playerTabLyrics}
              >
                <div className="border-b border-white/[0.08] pb-2.5">
                  <p className="text-sm font-semibold text-zinc-100">{activeTrack.title}</p>
                  <p className="text-xs text-zinc-400">{activeTrack.artist} · ZUNO Lyrics</p>
                </div>
                {activeTrack.lyrics.map((line, idx) => {
                  const isCurrent = idx === activeLyricIndex;
                  return (
                    <button
                      key={line.timeSec}
                      type="button"
                      onClick={() => setElapsedSec(line.timeSec)}
                      className={`w-full rounded-lg px-3 py-2 text-left transition-colors ${
                        isCurrent ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <p
                        className="text-sm font-medium transition-colors"
                        style={{ color: isCurrent ? palette.accent : '#A1A1AA' }}
                      >
                        {line.original}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">{line.translation}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {playerTab === 'aod' && (
              <div
                className="relative z-10 my-5 flex min-h-[252px] flex-col items-center justify-center text-center"
                aria-label={t.aodSubtitle}
              >
                <p className="font-mono text-xs text-zinc-500">{t.aodSubtitle}</p>
                <p className="mt-2 font-display text-6xl font-bold tracking-tight tabular-nums text-zinc-100">
                  22:32
                </p>
                <div className="mt-5 h-px w-20 bg-white/15" aria-hidden="true" />
                <p
                  className="mt-5 font-display text-base font-medium"
                  style={{ color: palette.accent }}
                >
                  {activeTrack.title}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {activeTrack.artist} · {activeTrack.album}
                </p>
                <p className="mt-5 max-w-xs text-[11px] text-zinc-500">{t.aodClockNote}</p>
              </div>
            )}

            <div className="relative z-10 border-t border-white/[0.08] pt-4">
              <div className="relative">
                <svg viewBox="0 0 360 44" className="h-11 w-full" aria-hidden="true">
                  <path
                    d={wavy.fullPath}
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {wavy.activePath && (
                    <path
                      d={wavy.activePath}
                      fill="none"
                      stroke={palette.accent}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  )}
                  <circle
                    cx={wavy.thumb.x}
                    cy={wavy.thumb.y}
                    r="7.5"
                    fill="rgba(255,255,255,0.16)"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1"
                  />
                  <circle cx={wavy.thumb.x} cy={wavy.thumb.y} r="4" fill="#FFFFFF" />
                </svg>

                <label htmlFor="zuno-progress-scrubber" className="sr-only">
                  Parça ilerleme çubuğu
                </label>
                <input
                  id="zuno-progress-scrubber"
                  type="range"
                  min={0}
                  max={activeTrack.durationSec}
                  value={elapsedSec}
                  onChange={(e) => setElapsedSec(Number(e.target.value))}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>

              <div className="flex items-center justify-between font-mono text-xs tabular-nums text-zinc-400">
                <span>{formatDuration(elapsedSec)}</span>
                <span>{formatDuration(activeTrack.durationSec)}</span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {DEMO_TRACKS.map((track, idx) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(idx)}
                      className={`min-h-[36px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                        idx === trackIndex
                          ? 'bg-white/10 text-zinc-100'
                          : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(trackIndex - 1)}
                    aria-label={t.prevLabel}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-all hover:bg-white/[0.1] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                  >
                    <SkipBack className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? t.pauseLabel : t.playLabel}
                    className="inline-flex h-11 min-w-[68px] items-center justify-center rounded-full bg-[var(--zuno-accent)] px-6 text-[var(--zuno-accent-ink)] shadow-lg transition-all duration-200 hover:bg-[var(--zuno-accent-hover)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(trackIndex + 1)}
                    aria-label={t.nextLabel}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-all hover:bg-white/[0.1] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                  >
                    <SkipForward className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
