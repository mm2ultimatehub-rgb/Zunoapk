import { ExternalLink } from 'lucide-react';
import { COPY, Locale, ZUNO_ECOSYSTEM_MODULES } from '../data/i18n';
import { useInViewReveal } from '../hooks/useInViewReveal';
import { ZUNO_ICON_STORE_URL } from '../utils/zunoRelease';

interface EcosystemShowcaseProps {
  locale: Locale;
}

export function EcosystemShowcase({ locale }: EcosystemShowcaseProps) {
  const t = COPY[locale].ecosystem;
  const { ref, isVisible } = useInViewReveal<HTMLElement>();

  return (
    <section
      id="ekosistem"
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

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ZUNO_ECOSYSTEM_MODULES.map((mod, idx) => (
              <a
                key={mod.name}
                href={mod.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111317] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--zuno-accent)]/45 hover:bg-[#15181E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tabular-nums text-[var(--zuno-accent)]">
                      0{idx + 1}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-[var(--zuno-accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-zinc-100 group-hover:text-white">
                    {mod.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {locale === 'tr' ? mod.roleTr : mod.roleEn}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111317] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-zinc-50">
                {t.iconStoreTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {t.iconStoreDesc}
              </p>

              <a
                href={ZUNO_ICON_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--zuno-accent)] px-4 py-2 text-xs font-semibold text-[var(--zuno-accent-ink)] transition-colors hover:bg-[var(--zuno-accent-hover)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
              >
                <span>{t.iconStoreCta}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <p className="text-xs font-medium text-zinc-300">{t.integrationsTitle}</p>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-zinc-400">
                {t.integrations.map((item) => (
                  <span key={item} className="truncate">
                    · {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
