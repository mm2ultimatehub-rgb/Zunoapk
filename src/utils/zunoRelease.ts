export const ZUNO_VERSION = 'v16.0.43';
export const ZUNO_PACKAGE_ID = 'com.zuno.music';

export const ZUNO_APK_URL =
  'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-gms-mobile-arm64-release.apk';

export const ZUNO_RELEASES_URL =
  'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/tag/v16.0.43';

export const ZUNO_REPO_URL = 'https://github.com/mm2ultimatehub-rgb/ZUNO';
export const ZUNO_ICON_STORE_URL = 'https://mm2ultimatehub-rgb.github.io/ZUNO-Icon-Store/';

export type ArchitectureType = 'arm64-v8a' | 'armeabi-v7a' | 'x86_64';

export interface ReleaseApkVariant {
  id: string;
  fileName: string;
  archLabel: string;
  variantLabel: string;
  sizeLabel: string;
  url: string;
}

export const ZUNO_RELEASE_VARIANTS: ReleaseApkVariant[] = [
  {
    id: 'gms-arm64',
    fileName: 'app-gms-mobile-arm64-release.apk',
    archLabel: 'arm64-v8a',
    variantLabel: 'GMS Mobile (Önerilen)',
    sizeLabel: '44.3 MB',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-gms-mobile-arm64-release.apk',
  },
  {
    id: 'foss-universal',
    fileName: 'app-foss-mobile-universal-release.apk',
    archLabel: 'Universal',
    variantLabel: 'FOSS Mobile (GMS Yok)',
    sizeLabel: '45.4 MB',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-foss-mobile-universal-release.apk',
  },
  {
    id: 'gms-armeabi',
    fileName: 'app-gms-mobile-armeabi-release.apk',
    archLabel: 'armeabi-v7a',
    variantLabel: 'GMS Mobile (32-bit)',
    sizeLabel: '44.0 MB',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-gms-mobile-armeabi-release.apk',
  },
  {
    id: 'gms-x86_64',
    fileName: 'app-gms-mobile-x86_64-release.apk',
    archLabel: 'x86_64',
    variantLabel: 'GMS Mobile (x86_64)',
    sizeLabel: '44.4 MB',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-gms-mobile-x86_64-release.apk',
  },
  {
    id: 'gms-universal',
    fileName: 'app-gms-mobile-universal-release.apk',
    archLabel: 'Universal',
    variantLabel: 'GMS Mobile (Tüm ABI)',
    sizeLabel: '47.1 MB',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-gms-mobile-universal-release.apk',
  },
  {
    id: 'gms-tv',
    fileName: 'app-gms-tv-universal-release.apk',
    archLabel: 'Universal TV',
    variantLabel: 'Android TV',
    sizeLabel: '47.1 MB',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO/releases/download/v16.0.43/app-gms-tv-universal-release.apk',
  },
];

export interface ApkMetadata {
  version: string;
  fileName: string;
  architecture: string;
  variant: string;
  buildType: string;
  repository: string;
  isValidReleaseUrl: boolean;
}

export interface CompatibilityInput {
  androidVersion: number;
  architecture: ArchitectureType;
  hasGms: boolean;
}

export interface CompatibilityResult {
  compatible: boolean;
  status: 'ready' | 'warning' | 'unsupported';
  reasonCode: 'compatible_arm64_gms' | 'compatible_foss' | 'compatible_alt_arch' | 'unsupported_android';
  recommendedVariant: ReleaseApkVariant;
}

export interface EqPreset {
  id: string;
  gains: [number, number, number, number, number];
}

export const EQ_BANDS_HZ = [60, 230, 910, 3600, 14000] as const;

export const EQ_PRESETS: EqPreset[] = [
  { id: 'flat', gains: [0, 0, 0, 0, 0] },
  { id: 'vinyl', gains: [3.5, 2.0, -0.5, 1.5, 3.0] },
  { id: 'bass', gains: [6.5, 4.0, 0.0, -1.0, 1.0] },
  { id: 'vocal', gains: [-2.0, 0.5, 4.0, 3.5, 1.5] },
  { id: 'night', gains: [2.5, 1.0, 1.5, -1.5, -3.0] },
];

export function parseApkMetadata(url: string): ApkMetadata {
  const match = url.match(
    /^https:\/\/github\.com\/([^/]+\/[^/]+)\/releases\/download\/([^/]+)\/([^/?#]+\.apk)(?:[?#].*)?$/i
  );

  if (!match) {
    return {
      version: 'unknown',
      fileName: 'unknown.apk',
      architecture: 'unknown',
      variant: 'unknown',
      buildType: 'unknown',
      repository: 'unknown',
      isValidReleaseUrl: false,
    };
  }

  const [, repository, version, fileName] = match;
  const lowerName = fileName.toLowerCase();

  return {
    version,
    fileName,
    architecture: lowerName.includes('arm64') ? 'arm64-v8a' : 'universal',
    variant: lowerName.includes('gms') ? 'GMS Mobile' : 'FOSS Mobile',
    buildType: lowerName.includes('release') ? 'Release' : 'Debug',
    repository,
    isValidReleaseUrl: true,
  };
}

export function checkDeviceCompatibility(input: CompatibilityInput): CompatibilityResult {
  const arm64Variant = ZUNO_RELEASE_VARIANTS[0];
  const fossVariant = ZUNO_RELEASE_VARIANTS[1];
  const armeabiVariant = ZUNO_RELEASE_VARIANTS[2];
  const x86Variant = ZUNO_RELEASE_VARIANTS[3];

  if (input.androidVersion < 8) {
    return {
      compatible: false,
      status: 'unsupported',
      reasonCode: 'unsupported_android',
      recommendedVariant: arm64Variant,
    };
  }

  if (!input.hasGms) {
    return {
      compatible: true,
      status: 'ready',
      reasonCode: 'compatible_foss',
      recommendedVariant: fossVariant,
    };
  }

  if (input.architecture === 'armeabi-v7a') {
    return {
      compatible: true,
      status: 'ready',
      reasonCode: 'compatible_alt_arch',
      recommendedVariant: armeabiVariant,
    };
  }

  if (input.architecture === 'x86_64') {
    return {
      compatible: true,
      status: 'ready',
      reasonCode: 'compatible_alt_arch',
      recommendedVariant: x86Variant,
    };
  }

  return {
    compatible: true,
    status: 'ready',
    reasonCode: 'compatible_arm64_gms',
    recommendedVariant: arm64Variant,
  };
}

export function clampEqGain(gain: number): number {
  if (!Number.isFinite(gain)) return 0;
  return Math.max(-12, Math.min(12, Math.round(gain * 2) / 2));
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
