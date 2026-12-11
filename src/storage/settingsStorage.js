import { STORAGE_KEYS } from './storageKeys.js';

export const DEFAULT_SETTINGS = {
  defaultFontSize: 72,
  defaultSpeed: 55,
  defaultMatrix: true,
  glowLevel: 'high',
  autoRotateFullscreen: false,
  keepScreenAwake: true,
  reducedMotion: false,
  hapticFeedback: true,
};

function getStorage(customStorage) {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function normalizeSettings(raw = {}) {
  return {
    defaultFontSize: Number.isFinite(Number(raw.defaultFontSize))
      ? Math.min(160, Math.max(24, Number(raw.defaultFontSize)))
      : DEFAULT_SETTINGS.defaultFontSize,
    defaultSpeed: Number.isFinite(Number(raw.defaultSpeed))
      ? Math.min(100, Math.max(10, Number(raw.defaultSpeed)))
      : DEFAULT_SETTINGS.defaultSpeed,
    defaultMatrix:
      typeof raw.defaultMatrix === 'boolean' ? raw.defaultMatrix : DEFAULT_SETTINGS.defaultMatrix,
    glowLevel: ['low', 'medium', 'high'].includes(raw.glowLevel)
      ? raw.glowLevel
      : DEFAULT_SETTINGS.glowLevel,
    autoRotateFullscreen:
      typeof raw.autoRotateFullscreen === 'boolean'
        ? raw.autoRotateFullscreen
        : DEFAULT_SETTINGS.autoRotateFullscreen,
    keepScreenAwake:
      typeof raw.keepScreenAwake === 'boolean'
        ? raw.keepScreenAwake
        : DEFAULT_SETTINGS.keepScreenAwake,
    reducedMotion:
      typeof raw.reducedMotion === 'boolean' ? raw.reducedMotion : DEFAULT_SETTINGS.reducedMotion,
    hapticFeedback:
      typeof raw.hapticFeedback === 'boolean' ? raw.hapticFeedback : DEFAULT_SETTINGS.hapticFeedback,
  };
}

export function getSettings(customStorage) {
  const storage = getStorage(customStorage);
  if (!storage) return { ...DEFAULT_SETTINGS };

  try {
    const raw = storage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return normalizeSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(partialSettings, customStorage) {
  const current = getSettings(customStorage);
  const next = normalizeSettings({ ...current, ...partialSettings });
  const storage = getStorage(customStorage);
  if (storage) {
    storage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(next));
  }
  return next;
}

export function resetSettings(customStorage) {
  const next = { ...DEFAULT_SETTINGS };
  const storage = getStorage(customStorage);
  if (storage) {
    storage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(next));
  }
  return next;
}
