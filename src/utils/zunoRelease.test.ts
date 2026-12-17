import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ZUNO_APK_URL,
  parseApkMetadata,
  checkDeviceCompatibility,
  clampEqGain,
  formatDuration,
} from './zunoRelease';
import { buildWavySeekPath, getInterpolatedOrganicPath } from './zunoVisuals';
import { resolveActivePalette } from './zunoTheme';

test('parseApkMetadata extracts ZUNO v16.0.43 arm64 GMS release info accurately', () => {
  const meta = parseApkMetadata(ZUNO_APK_URL);
  assert.equal(meta.isValidReleaseUrl, true);
  assert.equal(meta.version, 'v16.0.43');
  assert.equal(meta.fileName, 'app-gms-mobile-arm64-release.apk');
  assert.equal(meta.architecture, 'arm64-v8a');
  assert.equal(meta.variant, 'GMS Mobile');
  assert.equal(meta.buildType, 'Release');
  assert.equal(meta.repository, 'mm2ultimatehub-rgb/ZUNO');
});

test('checkDeviceCompatibility recommends exact matching v16.0.43 APK variant', () => {
  const arm64Gms = checkDeviceCompatibility({
    androidVersion: 14,
    architecture: 'arm64-v8a',
    hasGms: true,
  });
  assert.equal(arm64Gms.compatible, true);
  assert.equal(arm64Gms.reasonCode, 'compatible_arm64_gms');
  assert.equal(arm64Gms.recommendedVariant.fileName, 'app-gms-mobile-arm64-release.apk');

  const noGms = checkDeviceCompatibility({
    androidVersion: 13,
    architecture: 'arm64-v8a',
    hasGms: false,
  });
  assert.equal(noGms.compatible, true);
  assert.equal(noGms.reasonCode, 'compatible_foss');
  assert.equal(noGms.recommendedVariant.fileName, 'app-foss-mobile-universal-release.apk');

  const armeabi = checkDeviceCompatibility({
    androidVersion: 12,
    architecture: 'armeabi-v7a',
    hasGms: true,
  });
  assert.equal(armeabi.compatible, true);
  assert.equal(armeabi.recommendedVariant.fileName, 'app-gms-mobile-armeabi-release.apk');

  const tooOld = checkDeviceCompatibility({
    androidVersion: 7,
    architecture: 'arm64-v8a',
    hasGms: true,
  });
  assert.equal(tooOld.compatible, false);
  assert.equal(tooOld.reasonCode, 'unsupported_android');
});

test('organic morphing cover and wavy seek path generate valid SVG geometry', () => {
  const path = getInterpolatedOrganicPath(1.5, 160);
  assert.ok(path.startsWith('M'));
  assert.ok(path.endsWith('Z'));

  const wavy = buildWavySeekPath(0.45, 1.2, true);
  assert.ok(wavy.fullPath.startsWith('M'));
  assert.ok(wavy.activePath.startsWith('M'));
  assert.ok(wavy.thumb.x > 100 && wavy.thumb.x < 260);
});

test('resolveActivePalette supports automatic cover color extraction and manual seeds', () => {
  assert.equal(resolveActivePalette('auto', 'amber').accent, '#F5B864');
  assert.equal(resolveActivePalette('aqua', 'amber').accent, '#A3F0F0');
  assert.equal(resolveActivePalette('lavender', 'aqua').accent, '#C8B8FA');
});

test('clampEqGain and formatDuration handle edge cases safely', () => {
  assert.equal(clampEqGain(18), 12);
  assert.equal(clampEqGain(-20), -12);
  assert.equal(clampEqGain(3.3), 3.5);
  assert.equal(formatDuration(65), '1:05');
  assert.equal(formatDuration(-5), '0:00');
});
