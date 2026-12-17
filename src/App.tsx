import { CSSProperties, useEffect, useState } from 'react';
import { AppScreenshotsGallery } from './components/AppScreenshotsGallery';
import { EcosystemShowcase } from './components/EcosystemShowcase';
import { FeatureBento } from './components/FeatureBento';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InstallAndSpecs } from './components/InstallAndSpecs';
import { Navbar } from './components/Navbar';
import { DEMO_TRACKS, Locale } from './data/i18n';
import { EQ_PRESETS } from './utils/zunoRelease';
import { resolveActivePalette, ThemeSeedId } from './utils/zunoTheme';

export default function App() {
  const [locale, setLocale] = useState<Locale>('tr');
  const [trackIndex, setTrackIndex] = useState(0);
  const [themeSeed, setThemeSeed] = useState<ThemeSeedId>('auto');
  const [activePreset, setActivePreset] = useState<string>('vinyl');
  const [eqGains, setEqGains] = useState<[number, number, number, number, number]>([
    3.5, 2.0, -0.5, 1.5, 3.0,
  ]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const activeTrack = DEMO_TRACKS[trackIndex];
  const activePalette = resolveActivePalette(themeSeed, activeTrack.themeId);

  const themeVars = {
    '--zuno-accent': activePalette.accent,
    '--zuno-accent-hover': activePalette.accentHover,
    '--zuno-accent-ink': activePalette.accentInk,
    '--zuno-accent-soft': activePalette.accentSoft,
  } as CSSProperties;

  const handleSelectPreset = (presetId: string) => {
    const found = EQ_PRESETS.find((preset) => preset.id === presetId);
    if (!found) return;
    setActivePreset(found.id);
    setEqGains([...found.gains]);
  };

  const handleChangeBand = (index: number, value: number) => {
    setActivePreset('custom');
    setEqGains((prev) => {
      const next: [number, number, number, number, number] = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <div style={themeVars} className="min-h-screen bg-[#0A0B0D] text-[#F4F4F5]">
      <Navbar locale={locale} />
      <main>
        <HeroSection
          locale={locale}
          eqGains={eqGains}
          trackIndex={trackIndex}
          onChangeTrack={setTrackIndex}
          palette={activePalette}
        />
        <AppScreenshotsGallery locale={locale} />
        <FeatureBento
          locale={locale}
          eqGains={eqGains}
          activePreset={activePreset}
          onSelectPreset={handleSelectPreset}
          onChangeBand={handleChangeBand}
          themeSeed={themeSeed}
          onSelectThemeSeed={setThemeSeed}
          palette={activePalette}
        />
        <EcosystemShowcase locale={locale} />
        <InstallAndSpecs locale={locale} />
      </main>
      <Footer locale={locale} onChangeLocale={setLocale} />
    </div>
  );
}
