import { Capacitor, registerPlugin } from '@capacitor/core';

/**
 * TypeScript Capacitor bridge to Ilmizo's native Android OS-Level Salah Focus App Blocker
 * (`IlmizoSalahBlockerPlugin.java` + `IlmizoSalahBlockerAccessibilityService.java`).
 *
 * - On Android APK: inspects live Accessibility, Overlay, Usage Access & DND permissions,
 *   opens native Android Settings screens in 1 tap, and activates/stops real OS-level blocking.
 * - On Web / PWA: safely degrades without throwing, exposing which Android packages are armed.
 */

export interface NativeSalahBlockerStatus {
  supported: boolean;
  platform: 'android' | 'web' | 'ios';
  accessibilityEnabled: boolean;
  overlayEnabled: boolean;
  usageStatsEnabled: boolean;
  dndAccessEnabled: boolean;
  active: boolean;
  endsAtMs: number;
  remainingSeconds: number;
  nextPrayerName: string;
  blockedPackages: string[];
  blockedInterceptionsCount: number;
  autoBlockAtAzanEnabled: boolean;
}

interface StartFocusBlockOptions {
  blockedPackages: string[];
  durationSeconds: number;
  nextPrayerName: string;
  enableDnd: boolean;
  mindfulExitGateEnabled: boolean;
}

export interface AutoAzanBlockConfigOptions {
  enabled: boolean;
  blockedPackages: string[];
  durationMinutes: number;
  enableDnd: boolean;
  mindfulExitGateEnabled: boolean;
}

interface OpenSettingsResult {
  opened: boolean;
  reason?: string;
}

interface IlmizoSalahBlockerNativePlugin {
  getStatus(): Promise<NativeSalahBlockerStatus>;
  startFocusBlock(options: StartFocusBlockOptions): Promise<NativeSalahBlockerStatus>;
  stopFocusBlock(): Promise<NativeSalahBlockerStatus>;
  configureAutoAzanBlock(options: AutoAzanBlockConfigOptions): Promise<NativeSalahBlockerStatus>;
  openAccessibilitySettings(): Promise<OpenSettingsResult>;
  openOverlaySettings(): Promise<OpenSettingsResult>;
  openUsageAccessSettings(): Promise<OpenSettingsResult>;
  openDndSettings(): Promise<OpenSettingsResult>;
}

const IlmizoSalahBlocker = registerPlugin<IlmizoSalahBlockerNativePlugin>('IlmizoSalahBlocker');

/**
 * Maps Ilmizo's user-friendly distraction categories to verified Android package IDs
 * intercepted by IlmizoSalahBlockerAccessibilityService during active Salah Focus sessions.
 */
export const DISTRACTION_APP_ANDROID_PACKAGES: Record<string, string[]> = {
  instagram: ['com.instagram.android', 'com.instagram.lite'],
  youtube: [
    'com.google.android.youtube',
    'com.google.android.apps.youtube.kids',
    'com.google.android.apps.youtube.music',
  ],
  reels: [
    'com.zhiliaoapp.musically',
    'com.ss.android.ugc.trill',
    'com.snapchat.android',
    'com.facebook.katana',
    'com.facebook.lite',
    'in.mohalla.sharechat',
    'in.mohalla.video',
  ],
  x_social: [
    'com.twitter.android',
    'com.reddit.frontpage',
    'com.instagram.barcelona',
    'com.pinterest',
  ],
  games: [
    'com.pubg.imobile',
    'com.dts.freefireth',
    'com.dts.freefiremax',
    'com.supercell.clashofclans',
    'com.king.candycrushsaga',
    'com.roblox.client',
    'com.activision.callofduty.shooter',
    'com.ludo.king',
  ],
  chat: [
    'com.whatsapp',
    'com.whatsapp.w4b',
    'org.telegram.messenger',
    'com.discord',
    'com.facebook.orca',
  ],
};

export function resolveAndroidPackagesForAppIds(appIds: string[]): string[] {
  const pkgSet = new Set<string>();
  for (const id of appIds) {
    const mapped = DISTRACTION_APP_ANDROID_PACKAGES[id];
    if (mapped) {
      for (const pkg of mapped) {
        pkgSet.add(pkg);
      }
    } else if (id.includes('.')) {
      // Allow direct custom Android package names as well
      pkgSet.add(id.trim());
    }
  }
  return Array.from(pkgSet);
}

export function isNativeAndroidBlockerAvailable(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export function createWebFallbackBlockerStatus(
  armedPackages: string[] = [],
  autoBlockAtAzanEnabled: boolean = false
): NativeSalahBlockerStatus {
  return {
    supported: false,
    platform: 'web',
    accessibilityEnabled: false,
    overlayEnabled: false,
    usageStatsEnabled: false,
    dndAccessEnabled: false,
    active: false,
    endsAtMs: 0,
    remainingSeconds: 0,
    nextPrayerName: 'Salah',
    blockedPackages: armedPackages,
    blockedInterceptionsCount: 0,
    autoBlockAtAzanEnabled,
  };
}

export async function getNativeSalahBlockerStatus(
  armedPackages: string[] = []
): Promise<NativeSalahBlockerStatus> {
  if (!isNativeAndroidBlockerAvailable()) {
    return createWebFallbackBlockerStatus(armedPackages);
  }
  try {
    return await IlmizoSalahBlocker.getStatus();
  } catch {
    return createWebFallbackBlockerStatus(armedPackages);
  }
}

export async function startNativeSalahBlock(
  options: StartFocusBlockOptions
): Promise<NativeSalahBlockerStatus> {
  if (!isNativeAndroidBlockerAvailable()) {
    return createWebFallbackBlockerStatus(options.blockedPackages);
  }
  try {
    return await IlmizoSalahBlocker.startFocusBlock(options);
  } catch {
    return createWebFallbackBlockerStatus(options.blockedPackages);
  }
}

export async function stopNativeSalahBlock(): Promise<NativeSalahBlockerStatus> {
  if (!isNativeAndroidBlockerAvailable()) {
    return createWebFallbackBlockerStatus([]);
  }
  try {
    return await IlmizoSalahBlocker.stopFocusBlock();
  } catch {
    return createWebFallbackBlockerStatus([]);
  }
}

export async function configureNativeAutoAzanBlock(
  options: AutoAzanBlockConfigOptions
): Promise<NativeSalahBlockerStatus> {
  if (!isNativeAndroidBlockerAvailable()) {
    return createWebFallbackBlockerStatus(options.blockedPackages, options.enabled);
  }
  try {
    return await IlmizoSalahBlocker.configureAutoAzanBlock(options);
  } catch {
    return createWebFallbackBlockerStatus(options.blockedPackages, options.enabled);
  }
}

export async function openNativeAccessibilitySettings(): Promise<boolean> {
  if (!isNativeAndroidBlockerAvailable()) return false;
  try {
    const res = await IlmizoSalahBlocker.openAccessibilitySettings();
    return Boolean(res?.opened);
  } catch {
    return false;
  }
}

export async function openNativeOverlaySettings(): Promise<boolean> {
  if (!isNativeAndroidBlockerAvailable()) return false;
  try {
    const res = await IlmizoSalahBlocker.openOverlaySettings();
    return Boolean(res?.opened);
  } catch {
    return false;
  }
}

export async function openNativeUsageAccessSettings(): Promise<boolean> {
  if (!isNativeAndroidBlockerAvailable()) return false;
  try {
    const res = await IlmizoSalahBlocker.openUsageAccessSettings();
    return Boolean(res?.opened);
  } catch {
    return false;
  }
}

export async function openNativeDndSettings(): Promise<boolean> {
  if (!isNativeAndroidBlockerAvailable()) return false;
  try {
    const res = await IlmizoSalahBlocker.openDndSettings();
    return Boolean(res?.opened);
  } catch {
    return false;
  }
}
