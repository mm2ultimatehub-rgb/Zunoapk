import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { COPY, Locale } from '../data/i18n';
import { ZUNO_APK_URL } from '../utils/zunoRelease';
import { ZunoLogoMark } from './ZunoLogoMark';

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[locale].nav;

  const navItems = [
    { href: '#ekranlar', label: t.screens },
    { href: '#ekolayzir', label: t.equalizer },
    { href: '#ekosistem', label: t.ecosystem },
    { href: '#kurulum', label: t.install },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A0B0D]/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] rounded-sm"
        >
          <ZunoLogoMark className="h-7 w-7 transition-transform duration-300 group-hover:scale-105" />
          <span>ZUNO</span>
        </a>

        <nav aria-label="Ana gezinme" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-400 transition-colors duration-150 hover:text-zinc-100 hover:underline underline-offset-4 decoration-[var(--zuno-accent)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ZUNO_APK_URL}
            download="app-gms-mobile-arm64-release.apk"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--zuno-accent)] px-4 py-2 text-xs font-semibold text-[var(--zuno-accent-ink)] transition-colors duration-200 hover:bg-[var(--zuno-accent-hover)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0D]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.downloadCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zuno-accent)]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobil gezinme"
          className="border-t border-white/[0.08] bg-[#101216] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
