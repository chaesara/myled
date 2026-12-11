import React from 'react';
import { GlassCard } from '../components/GlassCard.jsx';
import { DownloadIcon } from '../components/Icons.jsx';
import { RangeSlider } from '../components/RangeSlider.jsx';

function ToggleRow({ id, title, subtitle, checked, onToggle }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '14px',
        padding: '10px 0',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div>
        <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{title}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{subtitle}</div>
      </div>

      <button
        type="button"
        id={id}
        data-testid={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onToggle(!checked)}
        style={{
          position: 'relative',
          width: '52px',
          height: '30px',
          borderRadius: '999px',
          border: '1px solid rgba(255,255,255,0.2)',
          background: checked ? 'var(--grad-cyan-green)' : 'rgba(255,255,255,0.12)',
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'background 200ms ease',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '3px',
            left: checked ? '24px' : '3px',
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            background: '#ffffff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
            transition: 'left 200ms var(--ease-liquid)',
          }}
        />
      </button>
    </div>
  );
}

export function Settings({
  settings,
  pwa,
  onUpdateSettings,
  onResetBannersRequest,
  onResetSettingsRequest,
  onOpenInstallGuide,
  onShowToast,
}) {
  const handleInstall = async () => {
    if (pwa.canPromptInstall) {
      const res = await pwa.promptInstall();
      if (res?.outcome === 'accepted') {
        onShowToast('CSR LED added to your device!');
      }
      return;
    }
    onOpenInstallGuide();
  };

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <header className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Display defaults, PWA install & offline storage</p>
        </div>
      </header>

      {/* New Banner Defaults */}
      <GlassCard padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>New Banner Defaults</h2>

        <RangeSlider
          id="settings-default-fontsize"
          label="Default Font Size"
          min={24}
          max={140}
          step={2}
          unit="px"
          value={settings.defaultFontSize}
          onChange={(val) => onUpdateSettings({ defaultFontSize: val })}
          accent="var(--neon-purple)"
        />

        <RangeSlider
          id="settings-default-speed"
          label="Default Animation Speed"
          min={10}
          max={100}
          step={1}
          unit="%"
          value={settings.defaultSpeed}
          onChange={(val) => onUpdateSettings({ defaultSpeed: val })}
          accent="var(--neon-cyan)"
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Default Glow Level
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['low', 'medium', 'high'].map((level) => (
              <button
                key={level}
                type="button"
                className={`btn btn--sm ${settings.glowLevel === level ? 'btn--primary' : 'btn--glass'}`}
                style={{ textTransform: 'capitalize' }}
                onClick={() => onUpdateSettings({ glowLevel: level })}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <ToggleRow
          id="setting-default-matrix"
          title="Default LED Dot-Matrix Grid"
          subtitle="Apply pixel dot texture to newly created banners"
          checked={settings.defaultMatrix}
          onToggle={(val) => onUpdateSettings({ defaultMatrix: val })}
        />
      </GlassCard>

      {/* Fullscreen & Device Behavior */}
      <GlassCard padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h2 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 700 }}>Display & Performance</h2>

        <ToggleRow
          id="setting-auto-rotate"
          title="Auto-Rotate 90° in Fullscreen"
          subtitle="Automatically flip banner sideways for landscape viewing"
          checked={settings.autoRotateFullscreen}
          onToggle={(val) => onUpdateSettings({ autoRotateFullscreen: val })}
        />

        <ToggleRow
          id="setting-wake-lock"
          title="Keep Screen Awake"
          subtitle="Prevent phone screen dimming during fullscreen display"
          checked={settings.keepScreenAwake}
          onToggle={(val) => onUpdateSettings({ keepScreenAwake: val })}
        />

        <ToggleRow
          id="setting-reduced-motion"
          title="Reduced Motion Mode"
          subtitle="Pause ambient UI motion and keep LED text steady"
          checked={settings.reducedMotion}
          onToggle={(val) => onUpdateSettings({ reducedMotion: val })}
        />
      </GlassCard>

      {/* PWA & iPhone Home Screen Setup */}
      <GlassCard glow="cyan" padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>PWA & iPhone Home Screen</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Status: {pwa.isInstalled ? 'Installed Standalone App' : 'Browser Mode'} •{' '}
              {pwa.isOnline ? 'Online' : 'Offline Mode Active'}
            </p>
          </div>

          {!pwa.isInstalled && (
            <button
              type="button"
              data-testid="settings-install-btn"
              className="btn btn--primary btn--sm"
              onClick={handleInstall}
            >
              <DownloadIcon size={16} />
              <span>Install App</span>
            </button>
          )}
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '0.84rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
          }}
        >
          <strong style={{ color: '#ffffff' }}>Install on iPhone (Safari):</strong>
          <ol style={{ margin: '6px 0 0', paddingLeft: '18px' }}>
            <li>Open LED Banner in Safari on your iPhone.</li>
            <li>Tap the Share icon at the bottom of Safari.</li>
            <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
            <li>Launch LED Banner from your Home Screen for edge-to-edge offline fullscreen use.</li>
          </ol>
        </div>
      </GlassCard>

      {/* Storage Reset Controls */}
      <GlassCard padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Data & Storage</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            data-testid="reset-banners-btn"
            className="btn btn--glass btn--sm"
            onClick={onResetBannersRequest}
          >
            Restore Starter Banners
          </button>
          <button
            type="button"
            data-testid="reset-settings-btn"
            className="btn btn--danger btn--sm"
            onClick={onResetSettingsRequest}
          >
            Reset Settings to Default
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
