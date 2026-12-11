import { STORAGE_KEYS } from './storageKeys.js';

export const DEFAULT_BANNER_TEMPLATE = {
  text: 'FUTURISTIC LED BANNER ⚡',
  textColor: '#22d3ee',
  backgroundMode: 'liquid-aurora',
  backgroundColor: '#05060d',
  fontSize: 72,
  speed: 55,
  animationMode: 'scroll-left',
  ledMatrix: true,
  glowIntensity: 'high',
};

export const SEED_BANNERS = [
  {
    id: 'seed-concert-glow',
    text: 'ENCORE ONE MORE SONG ⚡💜',
    textColor: '#39ff14',
    backgroundMode: 'liquid-aurora',
    backgroundColor: '#05060d',
    fontSize: 80,
    speed: 62,
    animationMode: 'scroll-left',
    ledMatrix: true,
    glowIntensity: 'high',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'seed-vip-pickup',
    text: 'VIP PICKUP • GATE B4 ✈️',
    textColor: '#22d3ee',
    backgroundMode: 'oled-black',
    backgroundColor: '#030408',
    fontSize: 74,
    speed: 48,
    animationMode: 'bounce',
    ledMatrix: true,
    glowIntensity: 'high',
    createdAt: '2026-12-01T11:00:00.000Z',
    updatedAt: '2026-12-01T11:00:00.000Z',
  },
  {
    id: 'seed-live-stream',
    text: 'ON AIR • LIVE STREAMING 🔴',
    textColor: '#c084fc',
    backgroundMode: 'purple-haze',
    backgroundColor: '#090b18',
    fontSize: 68,
    speed: 52,
    animationMode: 'blink',
    ledMatrix: true,
    glowIntensity: 'high',
    createdAt: '2026-12-01T12:00:00.000Z',
    updatedAt: '2026-12-01T12:00:00.000Z',
  },
  {
    id: 'seed-open-sign',
    text: 'OPEN 24/7 • CYBER LOUNGE',
    textColor: '#39ff14',
    backgroundMode: 'cyber-matrix',
    backgroundColor: '#04130f',
    fontSize: 64,
    speed: 45,
    animationMode: 'static',
    ledMatrix: true,
    glowIntensity: 'medium',
    createdAt: '2026-12-01T13:00:00.000Z',
    updatedAt: '2026-12-01T13:00:00.000Z',
  },
];

function getStorage(customStorage) {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function generateBannerId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `banner-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `banner-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function normalizeBanner(raw = {}) {
  return {
    id: raw.id || generateBannerId(),
    text: typeof raw.text === 'string' ? raw.text : DEFAULT_BANNER_TEMPLATE.text,
    textColor: raw.textColor || DEFAULT_BANNER_TEMPLATE.textColor,
    backgroundMode: raw.backgroundMode || DEFAULT_BANNER_TEMPLATE.backgroundMode,
    backgroundColor: raw.backgroundColor || DEFAULT_BANNER_TEMPLATE.backgroundColor,
    fontSize: Number.isFinite(Number(raw.fontSize))
      ? Math.min(160, Math.max(24, Number(raw.fontSize)))
      : DEFAULT_BANNER_TEMPLATE.fontSize,
    speed: Number.isFinite(Number(raw.speed))
      ? Math.min(100, Math.max(10, Number(raw.speed)))
      : DEFAULT_BANNER_TEMPLATE.speed,
    animationMode: raw.animationMode || DEFAULT_BANNER_TEMPLATE.animationMode,
    ledMatrix: typeof raw.ledMatrix === 'boolean' ? raw.ledMatrix : DEFAULT_BANNER_TEMPLATE.ledMatrix,
    glowIntensity: raw.glowIntensity || DEFAULT_BANNER_TEMPLATE.glowIntensity,
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString(),
  };
}

export function getBanners(customStorage) {
  const storage = getStorage(customStorage);
  if (!storage) return SEED_BANNERS.map(normalizeBanner);

  try {
    const raw = storage.getItem(STORAGE_KEYS.BANNERS);
    if (raw === null) {
      const seeded = SEED_BANNERS.map(normalizeBanner);
      storage.setItem(STORAGE_KEYS.BANNERS, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return SEED_BANNERS.map(normalizeBanner);
    }
    return parsed.map(normalizeBanner);
  } catch {
    return SEED_BANNERS.map(normalizeBanner);
  }
}

export function saveBannersList(banners, customStorage) {
  const storage = getStorage(customStorage);
  const normalized = banners.map(normalizeBanner);
  if (storage) {
    storage.setItem(STORAGE_KEYS.BANNERS, JSON.stringify(normalized));
  }
  return normalized;
}

export function saveBanner(bannerInput, customStorage) {
  const existing = getBanners(customStorage);
  const now = new Date().toISOString();
  const hasExistingId = Boolean(bannerInput.id) && existing.some((b) => b.id === bannerInput.id);

  let saved;
  let nextList;

  if (hasExistingId) {
    nextList = existing.map((item) => {
      if (item.id !== bannerInput.id) return item;
      saved = normalizeBanner({
        ...item,
        ...bannerInput,
        createdAt: item.createdAt,
        updatedAt: now,
      });
      return saved;
    });
  } else {
    saved = normalizeBanner({
      ...bannerInput,
      id: bannerInput.id || generateBannerId(),
      createdAt: now,
      updatedAt: now,
    });
    nextList = [saved, ...existing];
  }

  saveBannersList(nextList, customStorage);
  return { saved, banners: nextList };
}

export function deleteBanner(id, customStorage) {
  const existing = getBanners(customStorage);
  const nextList = existing.filter((item) => item.id !== id);
  saveBannersList(nextList, customStorage);
  return nextList;
}

export function duplicateBanner(id, customStorage) {
  const existing = getBanners(customStorage);
  const source = existing.find((item) => item.id === id);
  if (!source) return { duplicated: null, banners: existing };

  const now = new Date().toISOString();
  const duplicated = normalizeBanner({
    ...source,
    id: generateBannerId(),
    text: `${source.text} (Copy)`,
    createdAt: now,
    updatedAt: now,
  });
  const nextList = [duplicated, ...existing];
  saveBannersList(nextList, customStorage);
  return { duplicated, banners: nextList };
}

export function resetBannersToDefaults(customStorage) {
  const seeded = SEED_BANNERS.map(normalizeBanner);
  saveBannersList(seeded, customStorage);
  return seeded;
}
