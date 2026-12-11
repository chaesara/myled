import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deleteBanner,
  duplicateBanner,
  getBanners,
  resetBannersToDefaults,
  saveBanner,
} from '../src/storage/bannerStorage.js';
import { getSettings, resetSettings, saveSettings } from '../src/storage/settingsStorage.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
  };
}

test('bannerStorage seeds defaults on first access and supports CRUD', () => {
  const storage = createMemoryStorage();
  const initial = getBanners(storage);
  assert.equal(initial.length, 4);

  const { saved, banners: afterCreate } = saveBanner(
    {
      text: 'TEST NEON SIGN',
      textColor: '#39ff14',
      fontSize: 90,
      speed: 75,
      animationMode: 'scroll-right',
    },
    storage
  );

  assert.equal(afterCreate.length, 5);
  assert.equal(saved.text, 'TEST NEON SIGN');
  assert.equal(saved.animationMode, 'scroll-right');

  const { saved: updated, banners: afterUpdate } = saveBanner(
    { ...saved, text: 'UPDATED NEON SIGN' },
    storage
  );
  assert.equal(afterUpdate.length, 5);
  assert.equal(updated.text, 'UPDATED NEON SIGN');

  const { duplicated, banners: afterDup } = duplicateBanner(saved.id, storage);
  assert.equal(afterDup.length, 6);
  assert.match(duplicated.text, /\(Copy\)$/);

  const afterDelete = deleteBanner(duplicated.id, storage);
  assert.equal(afterDelete.length, 5);

  const afterReset = resetBannersToDefaults(storage);
  assert.equal(afterReset.length, 4);
});

test('settingsStorage persists partial updates and clamps bounds', () => {
  const storage = createMemoryStorage();
  const defaults = getSettings(storage);
  assert.equal(defaults.defaultFontSize, 72);
  assert.equal(defaults.keepScreenAwake, true);

  const updated = saveSettings(
    {
      defaultFontSize: 999,
      defaultSpeed: 2,
      autoRotateFullscreen: true,
      glowLevel: 'medium',
    },
    storage
  );

  assert.equal(updated.defaultFontSize, 160);
  assert.equal(updated.defaultSpeed, 10);
  assert.equal(updated.autoRotateFullscreen, true);
  assert.equal(updated.glowLevel, 'medium');

  const reloaded = getSettings(storage);
  assert.equal(reloaded.autoRotateFullscreen, true);

  const reset = resetSettings(storage);
  assert.equal(reset.autoRotateFullscreen, false);
  assert.equal(reset.defaultFontSize, 72);
});
