import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COPY, Locale } from '../data/i18n';
import {
  ZUNO_APK_URL,
  ZUNO_ICON_STORE_URL,
  ZUNO_RELEASES_URL,
} from '../utils/zunoRelease';
import { ZunoLogoMark } from './ZunoLogoMark';

interface FooterProps {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
}

export function Footer({ locale, onChangeLocale }: FooterProps) {
  const t = COPY[locale].footer;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ZUNO_APK_URL);
    } catch {
      // Ignore clipboard restriction
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="bg-[#08090B] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2.5">
            <ZunoLogoMark className="h-6 w-6" />
            <span className="font-display text-lg font-bold tracking-tight text-zinc-100">
              ZUNO
            </span>
          </div>
          <p className="mt-2 text-sm text-zinc-400">{t.tagline}</p>
          <p className="mt-3 text-xs text-zinc-500">{t.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={ZUNO_APK_URL}
            download="app-gms-mobile-arm64-release.apk"
            rel="noopener noreferrer"
            className="font-medium text-[var(--zuno-accent)] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            {t.directDownload}
          </a>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <a
            href={ZUNO_ICON_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline whitespace-nowrap shrink-0"
          >
            {t.iconStore}
          </a>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <a
            href={ZUNO_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline whitespace-nowrap shrink-0"
          >
            {t.releaseNotes}
          </a>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-zinc-300 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] rounded-sm"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--zuno-accent)]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            )}
            <span>{copied ? COPY[locale].hero.copiedLink : t.copyUrl}</span>
          </button>

          <div
            className="ml-0 flex items-center gap-1 rounded-lg border border-white/10 bg-[#111317] p-1 md:ml-3"
            role="group"
            aria-label="Dil seçimi / Language"
          >
            <button
              type="button"
              onClick={() => onChangeLocale('tr')}
              aria-pressed={locale === 'tr'}
              className={`min-h-[32px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                locale === 'tr' ? 'bg-[var(--zuno-accent)] text-[var(--zuno-accent-ink)] font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => onChangeLocale('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[32px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                locale === 'en' ? 'bg-[var(--zuno-accent)] text-[var(--zuno-accent-ink)] font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
