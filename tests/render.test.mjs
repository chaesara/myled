import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

test('all 5 pages and root App render cleanly with zero runtime errors', async () => {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const { App } = await vite.ssrLoadModule('/src/App.jsx');
    const { HomeDashboard } = await vite.ssrLoadModule('/src/pages/HomeDashboard.jsx');
    const { CreateBanner } = await vite.ssrLoadModule('/src/pages/CreateBanner.jsx');
    const { FullscreenLed } = await vite.ssrLoadModule('/src/pages/FullscreenLed.jsx');
    const { MyBanners } = await vite.ssrLoadModule('/src/pages/MyBanners.jsx');
    const { Settings } = await vite.ssrLoadModule('/src/pages/Settings.jsx');
    const { SEED_BANNERS, DEFAULT_BANNER_TEMPLATE } = await vite.ssrLoadModule(
      '/src/storage/bannerStorage.js'
    );
    const { DEFAULT_SETTINGS } = await vite.ssrLoadModule('/src/storage/settingsStorage.js');

    const appHtml = renderToStaticMarkup(React.createElement(App));
    assert.match(appHtml, /LED Banner/);
    assert.match(appHtml, /Create LED Banner/);
    assert.match(appHtml, /My Banners/);

    const mockPwa = {
      canPromptInstall: false,
      isInstalled: false,
      isIosSafari: true,
      isOnline: true,
      promptInstall: async () => ({ outcome: 'dismissed' }),
    };

    const homeHtml = renderToStaticMarkup(
      React.createElement(HomeDashboard, {
        banners: SEED_BANNERS,
        featuredBanner: DEFAULT_BANNER_TEMPLATE,
        settings: DEFAULT_SETTINGS,
        pwa: mockPwa,
        onCreateNew: () => {},
        onUseTemplate: () => {},
        onEditBanner: () => {},
        onDuplicateBanner: () => {},
        onDeleteBanner: () => {},
        onLaunchFullscreen: () => {},
        onNavigate: () => {},
        onShowToast: () => {},
      })
    );
    assert.match(homeHtml, /Instant Neon Templates/);
    assert.match(homeHtml, /Add to iPhone Home Screen/);

    const createHtml = renderToStaticMarkup(
      React.createElement(CreateBanner, {
        draft: DEFAULT_BANNER_TEMPLATE,
        isEditingExisting: false,
        playbackState: 'playing',
        onPlaybackChange: () => {},
        onChangeDraft: () => {},
        onSaveBanner: () => {},
        onSaveAsNew: () => {},
        onResetNew: () => {},
        onLaunchFullscreen: () => {},
        reducedMotion: false,
      })
    );
    assert.match(createHtml, /Scroll Left/);
    assert.match(createHtml, /Scroll Right/);
    assert.match(createHtml, /Blink/);
    assert.match(createHtml, /Bounce/);
    assert.match(createHtml, /Static/);
    assert.match(createHtml, /LED Text Color/);
    assert.match(createHtml, /Background Style/);

    const fsHtml = renderToStaticMarkup(
      React.createElement(FullscreenLed, {
        banner: DEFAULT_BANNER_TEMPLATE,
        settings: DEFAULT_SETTINGS,
        onClose: () => {},
        onEdit: () => {},
      })
    );
    assert.match(fsHtml, /fullscreen-overlay/);
    assert.match(fsHtml, /Rotate/);

    const myBannersHtml = renderToStaticMarkup(
      React.createElement(MyBanners, {
        banners: SEED_BANNERS,
        settings: DEFAULT_SETTINGS,
        onCreateNew: () => {},
        onPlayFullscreen: () => {},
        onEdit: () => {},
        onDuplicate: () => {},
        onDeleteRequest: () => {},
      })
    );
    assert.match(myBannersHtml, /ENCORE ONE MORE SONG/);
    assert.match(myBannersHtml, /Search saved banners/);

    const settingsHtml = renderToStaticMarkup(
      React.createElement(Settings, {
        settings: DEFAULT_SETTINGS,
        pwa: mockPwa,
        onUpdateSettings: () => {},
        onResetBannersRequest: () => {},
        onResetSettingsRequest: () => {},
        onShowToast: () => {},
      })
    );
    assert.match(settingsHtml, /Add to Home Screen/);
    assert.match(settingsHtml, /Keep Screen Awake/);
  } finally {
    await vite.close();
  }
});
