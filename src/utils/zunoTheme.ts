export type ThemeSeedId = 'auto' | 'aqua' | 'amber' | 'sage' | 'lavender';

export interface ZunoThemePalette {
  id: Exclude<ThemeSeedId, 'auto'>;
  accent: string;
  accentHover: string;
  accentInk: string;
  accentSoft: string;
}

export const ZUNO_THEME_PALETTES: Record<Exclude<ThemeSeedId, 'auto'>, ZunoThemePalette> = {
  aqua: {
    id: 'aqua',
    accent: '#A3F0F0',
    accentHover: '#C2F7F7',
    accentInk: '#061314',
    accentSoft: 'rgba(163, 240, 240, 0.14)',
  },
  amber: {
    id: 'amber',
    accent: '#F5B864',
    accentHover: '#F9CC8A',
    accentInk: '#171005',
    accentSoft: 'rgba(245, 184, 100, 0.14)',
  },
  sage: {
    id: 'sage',
    accent: '#9CE5B8',
    accentHover: '#BCEFD0',
    accentInk: '#07150C',
    accentSoft: 'rgba(156, 229, 184, 0.14)',
  },
  lavender: {
    id: 'lavender',
    accent: '#C8B8FA',
    accentHover: '#DDD2FC',
    accentInk: '#110B1F',
    accentSoft: 'rgba(200, 184, 250, 0.15)',
  },
};

export function resolveActivePalette(
  seedId: ThemeSeedId,
  trackThemeId: Exclude<ThemeSeedId, 'auto'>
): ZunoThemePalette {
  const key = seedId === 'auto' ? trackThemeId : seedId;
  return ZUNO_THEME_PALETTES[key];
}
