import { useState } from 'react';
import { CheckCircle2, ChevronDown, Download, XCircle } from 'lucide-react';
import { COPY, Locale } from '../data/i18n';
import { useInViewReveal } from '../hooks/useInViewReveal';
import {
  ArchitectureType,
  checkDeviceCompatibility,
  ZUNO_RELEASE_VARIANTS,
} from '../utils/zunoRelease';

interface InstallAndSpecsProps {
  locale: Locale;
}

export function InstallAndSpecs({ locale }: InstallAndSpecsProps) {
  const t = COPY[locale].install;
  const { ref, isVisible } = useInViewReveal<HTMLElement>();
  const [androidVersion, setAndroidVersion] = useState<number>(14);
  const [architecture, setArchitecture] = useState<ArchitectureType>('arm64-v8a');
  const [hasGms, setHasGms] = useState<boolean>(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showAllBuilds, setShowAllBuilds] = useState<boolean>(false);

  const verdict = checkDeviceCompatibility({ androidVersion, architecture, hasGms });
  const verdictCopy = t.verdicts[verdict.reasonCode];

  return (
    <section
      id="kurulum"
      ref={ref}
      className={`border-b border-white/[0.08] py-16 sm:py-20 zuno-reveal ${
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

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.09] bg-[#111317] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-zinc-50">
              {t.checkerTitle}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">{t.checkerDesc}</p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="android-version-select"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {t.androidLabel}
                </label>
                <select
                  id="android-version-select"
                  value={androidVersion}
                  onChange={(e) => setAndroidVersion(Number(e.target.value))}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2 text-sm text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                >
                  <option value={15}>Android 15</option>
                  <option value={14}>Android 14</option>
                  <option value={13}>Android 13</option>
                  <option value={12}>Android 12</option>
                  <option value={10}>Android 10 / 11</option>
                  <option value={8}>Android 8.0 / 9</option>
                  <option value={7}>Android 7.1 veya altı</option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-zinc-300">{t.archLabel}</span>
                <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label={t.archLabel}>
                  {(['arm64-v8a', 'armeabi-v7a', 'x86_64'] as ArchitectureType[]).map((arch) => (
                    <button
                      key={arch}
                      type="button"
                      onClick={() => setArchitecture(arch)}
                      aria-pressed={architecture === arch}
                      className={`min-h-[44px] rounded-lg px-2 py-2 font-mono text-[11px] sm:text-xs transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                        architecture === arch
                          ? 'bg-[var(--zuno-accent)] font-semibold text-[var(--zuno-accent-ink)]'
                          : 'border border-white/10 bg-[#0A0B0D] text-zinc-300 hover:border-white/25'
                      }`}
                    >
                      {arch}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <span className="block text-xs font-medium text-zinc-300">{t.gmsLabel}</span>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={t.gmsLabel}>
                <button
                  type="button"
                  onClick={() => setHasGms(true)}
                  aria-pressed={hasGms}
                  className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                    hasGms
                      ? 'bg-[var(--zuno-accent)] font-semibold text-[var(--zuno-accent-ink)]'
                      : 'border border-white/10 bg-[#0A0B0D] text-zinc-300 hover:border-white/25'
                  }`}
                >
                  {t.gmsYes}
                </button>
                <button
                  type="button"
                  onClick={() => setHasGms(false)}
                  aria-pressed={!hasGms}
                  className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] ${
                    !hasGms
                      ? 'bg-[var(--zuno-accent)] font-semibold text-[var(--zuno-accent-ink)]'
                      : 'border border-white/10 bg-[#0A0B0D] text-zinc-300 hover:border-white/25'
                  }`}
                >
                  {t.gmsNo}
                </button>
              </div>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={`mt-6 flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center ${
                verdict.compatible
                  ? 'border-[var(--zuno-accent)]/35 bg-[#0D1E20]/55 text-zinc-100'
                  : 'border-rose-500/35 bg-rose-950/30 text-rose-100'
              }`}
            >
              <div className="flex items-start gap-3">
                {verdict.compatible ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--zuno-accent)]" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                )}
                <div>
                  <p className="text-sm font-semibold">{verdictCopy.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">{verdictCopy.detail}</p>
                </div>
              </div>

              {verdict.compatible && (
                <a
                  href={verdict.recommendedVariant.url}
                  download={verdict.recommendedVariant.fileName}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[var(--zuno-accent)] px-4 py-2 text-xs font-semibold text-[var(--zuno-accent-ink)] transition-colors hover:bg-[var(--zuno-accent-hover)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.downloadMatchedCta}</span>
                </a>
              )}
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <h4 className="font-display text-base font-semibold text-zinc-100">
                {t.stepsTitle}
              </h4>
              <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {t.steps.map((step) => (
                  <li key={step.title} className="space-y-1.5">
                    <p className="text-sm font-semibold text-zinc-100">{step.title}</p>
                    <p className="text-xs leading-relaxed text-zinc-400">{step.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div id="surum" className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.09] bg-[#111317] p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold text-zinc-50">
                {t.specsTitle}
              </h3>

              <dl className="mt-5 divide-y divide-white/[0.07]">
                {t.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="text-zinc-400">{spec.label}</dt>
                    <dd className="truncate font-mono text-xs tabular-nums text-zinc-100">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                aria-expanded={showAllBuilds}
                onClick={() => setShowAllBuilds((prev) => !prev)}
                className="mt-4 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0A0B0D] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[var(--zuno-accent)]/40 hover:text-[var(--zuno-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
              >
                <span>{t.allBuildsTitle}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    showAllBuilds ? 'rotate-180 text-[var(--zuno-accent)]' : 'text-zinc-400'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showAllBuilds && (
                <ul className="mt-3 divide-y divide-white/[0.06] border-t border-white/[0.06] pt-2">
                  {ZUNO_RELEASE_VARIANTS.map((variant) => (
                    <li
                      key={variant.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-zinc-200">{variant.variantLabel}</p>
                        <p className="font-mono text-[11px] tabular-nums text-zinc-400">
                          {variant.archLabel} · {variant.sizeLabel}
                        </p>
                      </div>
                      <a
                        href={variant.url}
                        download={variant.fileName}
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 font-mono text-[11px] text-[var(--zuno-accent)] transition-colors hover:bg-[var(--zuno-accent)] hover:text-[var(--zuno-accent-ink)] whitespace-nowrap shrink-0"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        <span>APK</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#111317] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-zinc-50">
                {t.faqTitle}
              </h3>
              <div className="mt-4 divide-y divide-white/[0.07]">
                {t.faqs.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left text-sm font-medium text-zinc-200 transition-colors hover:text-[var(--zuno-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] rounded-sm"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[var(--zuno-accent)]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-2 pt-1 text-xs leading-relaxed text-zinc-400">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
