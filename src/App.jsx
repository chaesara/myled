import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { PLAYBACK_STATES } from './engine/animationModes.js';
import {
  DEFAULT_BANNER_TEMPLATE,
  deleteBanner,
  duplicateBanner,
  getBanners,
  resetBannersToDefaults,
  saveBanner,
} from './storage/bannerStorage.js';
import { getSettings, resetSettings, saveSettings } from './storage/settingsStorage.js';
import { usePwaInstall } from './hooks/usePwaInstall.js';
import { AmbientBackground } from './components/AmbientBackground.jsx';
import { ConfirmModal } from './components/ConfirmModal.jsx';
import { FloatingNav } from './components/FloatingNav.jsx';
import { InstallGuideModal } from './components/InstallGuideModal.jsx';
import { CreateBanner } from './pages/CreateBanner.jsx';
import { FullscreenLed } from './pages/FullscreenLed.jsx';
import { HomeDashboard } from './pages/HomeDashboard.jsx';
import { MyBanners } from './pages/MyBanners.jsx';
import { Settings } from './pages/Settings.jsx';

function buildDraftFromSettings(settings) {
  return {
    ...DEFAULT_BANNER_TEMPLATE,
    fontSize: settings.defaultFontSize,
    speed: settings.defaultSpeed,
    ledMatrix: settings.defaultMatrix,
    glowIntensity: settings.glowLevel,
  };
}

export function App() {
  const [settings, setSettings] = useState(() => getSettings());
  const [banners, setBanners] = useState(() => getBanners());
  const [activeTab, setActiveTab] = useState('home');
  const [draft, setDraft] = useState(() => buildDraftFromSettings(getSettings()));
  const [playbackState, setPlaybackState] = useState(PLAYBACK_STATES.PLAYING);
  const [fullscreenBanner, setFullscreenBanner] = useState(null);
  const [modalState, setModalState] = useState(null);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const pwa = usePwaInstall();

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const isEditingExisting = useMemo(
    () => Boolean(draft?.id) && banners.some((b) => b.id === draft.id),
    [draft?.id, banners]
  );

  const featuredBanner = useMemo(() => {
    if (draft?.text?.trim()) return draft;
    return banners[0] || DEFAULT_BANNER_TEMPLATE;
  }, [draft, banners]);

  const handleStartNewBanner = () => {
    setDraft(buildDraftFromSettings(settings));
    setPlaybackState(PLAYBACK_STATES.PLAYING);
    setActiveTab('create');
  };

  const handleUseTemplate = (templateConfig) => {
    setDraft({ ...templateConfig });
    setPlaybackState(PLAYBACK_STATES.PLAYING);
    setActiveTab('create');
    showToast('Template loaded into editor');
  };

  const handleEditBanner = (banner) => {
    setFullscreenBanner(null);
    setDraft({ ...banner });
    setPlaybackState(PLAYBACK_STATES.PLAYING);
    setActiveTab('create');
  };

  const handleSaveBanner = () => {
    const cleanText = (draft.text || '').trim();
    if (!cleanText) {
      showToast('Please enter banner text before saving');
      return;
    }
    const { saved, banners: nextList } = saveBanner({ ...draft, text: cleanText });
    setBanners(nextList);
    setDraft(saved);
    showToast(isEditingExisting ? 'Banner updated!' : 'Banner saved to My Banners!');
  };

  const handleSaveAsNew = () => {
    const cleanText = (draft.text || '').trim();
    if (!cleanText) {
      showToast('Please enter banner text before saving');
      return;
    }
    const { id: _ignored, createdAt: _c, updatedAt: _u, ...rest } = draft;
    const { saved, banners: nextList } = saveBanner({ ...rest, text: cleanText });
    setBanners(nextList);
    setDraft(saved);
    showToast('Saved as a new banner!');
  };

  const handleDuplicateBanner = (banner) => {
    const { banners: nextList } = duplicateBanner(banner.id);
    setBanners(nextList);
    showToast('Banner duplicated');
  };

  const requestDeleteBanner = (banner) => {
    setModalState({
      title: 'Delete Banner?',
      message: `Remove "${banner.text}" from your saved banners? This cannot be undone.`,
      confirmLabel: 'Delete',
      danger: true,
      onConfirm: () => {
        const nextList = deleteBanner(banner.id);
        setBanners(nextList);
        if (draft.id === banner.id) {
          setDraft((prev) => {
            const { id: _id, ...rest } = prev;
            return rest;
          });
        }
        setModalState(null);
        showToast('Banner deleted');
      },
    });
  };

  const handleUpdateSettings = (partial) => {
    const next = saveSettings(partial);
    setSettings(next);
    showToast('Settings saved');
  };

  const requestResetBanners = () => {
    setModalState({
      title: 'Restore Starter Banners?',
      message: 'This will replace your current banner list with the 4 starter templates.',
      confirmLabel: 'Restore',
      danger: false,
      onConfirm: () => {
        const nextList = resetBannersToDefaults();
        setBanners(nextList);
        setModalState(null);
        showToast('Starter banners restored');
      },
    });
  };

  const requestResetSettings = () => {
    setModalState({
      title: 'Reset Settings?',
      message: 'All preferences will be restored to factory defaults.',
      confirmLabel: 'Reset',
      danger: true,
      onConfirm: () => {
        const next = resetSettings();
        setSettings(next);
        setModalState(null);
        showToast('Settings reset to default');
      },
    });
  };

  return (
    <div className={settings.reducedMotion ? 'reduced-motion' : ''}>
      <AmbientBackground />

      {toastMessage && (
        <div className="toast-container" role="status" aria-live="polite">
          <div className="toast-pill">{toastMessage}</div>
        </div>
      )}

      <main className="app-shell">
        <div className="app-container">
          {activeTab === 'home' && (
            <HomeDashboard
              banners={banners}
              featuredBanner={featuredBanner}
              settings={settings}
              pwa={pwa}
              onCreateNew={handleStartNewBanner}
              onUseTemplate={handleUseTemplate}
              onEditBanner={handleEditBanner}
              onDuplicateBanner={handleDuplicateBanner}
              onDeleteBanner={requestDeleteBanner}
              onLaunchFullscreen={(b) => setFullscreenBanner(b)}
              onNavigate={setActiveTab}
              onOpenInstallGuide={() => setInstallGuideOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activeTab === 'create' && (
            <CreateBanner
              draft={draft}
              isEditingExisting={isEditingExisting}
              playbackState={playbackState}
              onPlaybackChange={setPlaybackState}
              onChangeDraft={setDraft}
              onSaveBanner={handleSaveBanner}
              onSaveAsNew={handleSaveAsNew}
              onResetNew={handleStartNewBanner}
              onLaunchFullscreen={(b) => setFullscreenBanner(b)}
              reducedMotion={settings.reducedMotion}
            />
          )}

          {activeTab === 'banners' && (
            <MyBanners
              banners={banners}
              settings={settings}
              onCreateNew={handleStartNewBanner}
              onPlayFullscreen={(b) => setFullscreenBanner(b)}
              onEdit={handleEditBanner}
              onDuplicate={handleDuplicateBanner}
              onDeleteRequest={requestDeleteBanner}
            />
          )}

          {activeTab === 'settings' && (
            <Settings
              settings={settings}
              pwa={pwa}
              onUpdateSettings={handleUpdateSettings}
              onResetBannersRequest={requestResetBanners}
              onResetSettingsRequest={requestResetSettings}
              onOpenInstallGuide={() => setInstallGuideOpen(true)}
              onShowToast={showToast}
            />
          )}
        </div>
      </main>

      {!fullscreenBanner && <FloatingNav activeTab={activeTab} onNavigate={setActiveTab} />}

      {fullscreenBanner && (
        <FullscreenLed
          banner={fullscreenBanner}
          settings={settings}
          onClose={() => setFullscreenBanner(null)}
          onEdit={handleEditBanner}
        />
      )}

      <ConfirmModal
        open={Boolean(modalState)}
        title={modalState?.title || ''}
        message={modalState?.message || ''}
        confirmLabel={modalState?.confirmLabel || 'Confirm'}
        danger={modalState?.danger !== false}
        onConfirm={() => modalState?.onConfirm?.()}
        onCancel={() => setModalState(null)}
      />

      <InstallGuideModal
        open={installGuideOpen}
        isIosSafari={pwa.isIosSafari}
        onClose={() => setInstallGuideOpen(false)}
      />
    </div>
  );
}

export default App;
