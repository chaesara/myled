import React from 'react';
import { PLAYBACK_STATES } from '../engine/animationModes.js';
import { QUICK_TEMPLATES } from '../engine/presets.js';
import { BannerCard } from '../components/BannerCard.jsx';
import { GlassCard } from '../components/GlassCard.jsx';
import {
  DownloadIcon,
  FullscreenIcon,
  LayersIcon,
  PlusCircleIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import { LedStage } from '../components/LedStage.jsx';

export function HomeDashboard({
  banners,
  featuredBanner,
  settings,
  pwa,
  onCreateNew,
  onUseTemplate,
  onEditBanner,
  onDuplicateBanner,
  onDeleteBanner,
  onLaunchFullscreen,
  onNavigate,
  onOpenInstallGuide,
  onShowToast,
}) {
  const recentBanners = banners.slice(0, 2);

  const handleInstallClick = async () => {
    if (pwa.canPromptInstall) {
      const res = await pwa.promptInstall();
      if (res?.outcome === 'accepted') {
        onShowToast('CSR LED installed to your device!');
      }
      return;
    }
    onOpenInstallGuide();
  };

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Header */}
      <header className="page-header">
        <div>
          <h1 className="page-title">LED Banner</h1>
          <p className="page-subtitle">Futuristic Liquid Glass Display Studio</p>
        </div>

        <div className="glass-badge" title={pwa.isOnline ? 'Offline cache active' : 'Running offline'}>
          <span
            className="glass-badge__dot"
            style={{
              background: pwa.isOnline ? 'var(--neon-green)' : 'var(--neon-cyan)',
              boxShadow: pwa.isOnline ? '0 0 10px var(--neon-green)' : '0 0 10px var(--neon-cyan)',
            }}
          />
          <span>{pwa.isInstalled ? 'App Mode' : pwa.isOnline ? 'PWA Ready' : 'Offline Mode'}</span>
        </div>
      </header>

      {/* Hero Preview Card */}
      <GlassCard glow="cyan" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SparklesIcon size={18} />
            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Live Stage Spotlight</span>
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Tap preview for fullscreen
          </span>
        </div>

        <LedStage
          banner={featuredBanner}
          height={146}
          fontScale={0.72}
          playbackState={PLAYBACK_STATES.PLAYING}
          reducedMotion={settings.reducedMotion}
          onClick={() => onLaunchFullscreen(featuredBanner)}
        />

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            data-testid="home-create-cta"
            className="btn btn--primary"
            style={{ flex: '1 1 180px' }}
            onClick={onCreateNew}
          >
            <PlusCircleIcon size={18} />
            <span>Create LED Banner</span>
          </button>

          <button
            type="button"
            data-testid="home-fullscreen-cta"
            className="btn btn--cyan"
            style={{ flex: '1 1 150px' }}
            onClick={() => onLaunchFullscreen(featuredBanner)}
          >
            <FullscreenIcon size={18} />
            <span>Launch Fullscreen</span>
          </button>
        </div>
      </GlassCard>

      {/* Quick Stats + PWA Install Prompt (always shown when not yet installed) */}
      {!pwa.isInstalled && (
        <GlassCard glow="purple" padding="14px 16px">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ flex: '1 1 200px', minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                Add to {pwa.isIosSafari ? 'iPhone Home Screen' : 'Home Screen'}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                {pwa.canPromptInstall
                  ? 'Install CSR LED as an offline fullscreen web app.'
                  : 'Install CSR LED to your Home Screen for fullscreen offline mode.'}
              </div>
            </div>
            <button
              type="button"
              data-testid="home-install-btn"
              className="btn btn--primary btn--sm"
              onClick={handleInstallClick}
            >
              <DownloadIcon size={16} />
              <span>Install App</span>
            </button>
          </div>
        </GlassCard>
      )}

      {/* Quick Templates */}
      <section>
        <div className="section-heading">
          <h2>Instant Neon Templates</h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {QUICK_TEMPLATES.length} ready styles
          </span>
        </div>

        <div className="grid-2">
          {QUICK_TEMPLATES.map((tpl) => (
            <GlassCard
              key={tpl.id}
              padding="14px"
              interactive
              style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <LedStage
                banner={tpl.config}
                height={88}
                fontScale={0.44}
                playbackState={PLAYBACK_STATES.PLAYING}
                reducedMotion={settings.reducedMotion}
                borderRadius={14}
                onClick={() => onLaunchFullscreen(tpl.config)}
              />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{tpl.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{tpl.subtitle}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', minWidth: 0 }}>
                <button
                  type="button"
                  className="btn btn--glass btn--sm"
                  style={{ flex: '1 1 0', minWidth: 0 }}
                  onClick={() => onUseTemplate(tpl.config)}
                >
                  Customize
                </button>
                <button
                  type="button"
                  className="btn btn--cyan btn--sm"
                  style={{ flex: '1 1 0', minWidth: 0 }}
                  onClick={() => onLaunchFullscreen(tpl.config)}
                >
                  <FullscreenIcon size={14} />
                  <span>Show</span>
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Recent Saved Banners */}
      <section>
        <div className="section-heading">
          <h2>My Recent Banners ({banners.length})</h2>
          <button
            type="button"
            className="btn btn--glass btn--sm"
            onClick={() => onNavigate('banners')}
          >
            <LayersIcon size={15} />
            <span>View All</span>
          </button>
        </div>

        {recentBanners.length > 0 ? (
          <div className="grid-2">
            {recentBanners.map((banner) => (
              <BannerCard
                key={banner.id}
                banner={banner}
                reducedMotion={settings.reducedMotion}
                onPlayFullscreen={onLaunchFullscreen}
                onEdit={onEditBanner}
                onDuplicate={onDuplicateBanner}
                onDelete={onDeleteBanner}
              />
            ))}
          </div>
        ) : (
          <GlassCard padding="18px">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 700 }}>No saved banners yet</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Create your first custom neon signboard in seconds.
                </div>
              </div>
              <button type="button" className="btn btn--primary btn--sm" onClick={onCreateNew}>
                Create First Banner
              </button>
            </div>
          </GlassCard>
        )}
      </section>
    </div>
  );
}
