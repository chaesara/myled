import React, { useEffect, useRef, useState } from 'react';
import { PLAYBACK_STATES } from '../engine/animationModes.js';
import { useWakeLock } from '../hooks/useWakeLock.js';
import { CloseIcon, EditIcon, RotateIcon } from '../components/Icons.jsx';
import { LedStage } from '../components/LedStage.jsx';
import { PlaybackControls } from '../components/PlaybackControls.jsx';

export function FullscreenLed({
  banner,
  settings,
  onClose,
  onEdit,
}) {
  const rootRef = useRef(null);
  const [playbackState, setPlaybackState] = useState(PLAYBACK_STATES.PLAYING);
  const [rotated, setRotated] = useState(Boolean(settings.autoRotateFullscreen));
  const [hudVisible, setHudVisible] = useState(true);
  const [localSpeed, setLocalSpeed] = useState(banner?.speed || 55);

  useWakeLock(Boolean(settings.keepScreenAwake));

  useEffect(() => {
    setLocalSpeed(banner?.speed || 55);
  }, [banner?.speed]);

  // Attempt native Fullscreen API; iPhone Safari falls back smoothly to fixed 100dvh overlay
  useEffect(() => {
    const el = rootRef.current;
    if (el && typeof el.requestFullscreen === 'function') {
      el.requestFullscreen().catch(() => {});
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setPlaybackState((prev) =>
          prev === PLAYBACK_STATES.PLAYING ? PLAYBACK_STATES.PAUSED : PLAYBACK_STATES.PLAYING
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [onClose]);

  // Auto-hide HUD while actively playing
  useEffect(() => {
    if (!hudVisible || playbackState !== PLAYBACK_STATES.PLAYING) return undefined;
    const timer = window.setTimeout(() => {
      setHudVisible(false);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [hudVisible, playbackState]);

  const effectiveBanner = {
    ...banner,
    speed: localSpeed,
    fontSize: Math.min(180, Math.round((banner?.fontSize || 72) * 1.45)),
  };

  return (
    <div
      ref={rootRef}
      data-testid="fullscreen-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        width: '100vw',
        height: '100dvh',
        background: '#020308',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        touchAction: 'manipulation',
      }}
      onClick={() => setHudVisible((prev) => !prev)}
    >
      <LedStage
        banner={effectiveBanner}
        height="100dvh"
        fontScale={1}
        rotated={rotated}
        playbackState={playbackState}
        reducedMotion={settings.reducedMotion}
        borderRadius={0}
      />

      {/* Top Hint & Exit */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          top: 'calc(14px + var(--safe-top))',
          left: 'calc(14px + var(--safe-left))',
          right: 'calc(14px + var(--safe-right))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          opacity: hudVisible ? 1 : 0,
          pointerEvents: hudVisible ? 'auto' : 'none',
          transform: hudVisible ? 'translateY(0)' : 'translateY(-12px)',
          transition: 'opacity 240ms ease, transform 240ms ease',
        }}
      >
        <div className="glass-badge" style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
          <span>Tap screen to hide controls</span>
        </div>

        <button
          type="button"
          data-testid="fullscreen-close-btn"
          className="btn btn--glass btn--sm"
          onClick={onClose}
          aria-label="Exit Fullscreen"
        >
          <CloseIcon size={17} />
          <span>Exit</span>
        </button>
      </div>

      {/* Bottom Floating Liquid Glass HUD */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          left: 'calc(14px + var(--safe-left))',
          right: 'calc(14px + var(--safe-right))',
          bottom: 'calc(16px + var(--safe-bottom))',
          display: 'flex',
          justifyContent: 'center',
          opacity: hudVisible ? 1 : 0,
          pointerEvents: hudVisible ? 'auto' : 'none',
          transform: hudVisible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 240ms ease, transform 240ms ease',
        }}
      >
        <div
          className="glass-card"
          style={{
            padding: '12px 14px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            maxWidth: '640px',
            width: '100%',
            background: 'rgba(10, 14, 28, 0.82)',
          }}
        >
          <PlaybackControls
            compact
            playbackState={playbackState}
            onPlay={() => setPlaybackState(PLAYBACK_STATES.PLAYING)}
            onPause={() => setPlaybackState(PLAYBACK_STATES.PAUSED)}
            onStop={() => setPlaybackState(PLAYBACK_STATES.STOPPED)}
          />

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              className="btn btn--glass btn--sm"
              aria-label="Decrease speed"
              onClick={() => setLocalSpeed((s) => Math.max(10, s - 10))}
            >
              -
            </button>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, minWidth: '58px', textAlign: 'center' }}>
              {localSpeed}%
            </span>
            <button
              type="button"
              className="btn btn--glass btn--sm"
              aria-label="Increase speed"
              onClick={() => setLocalSpeed((s) => Math.min(100, s + 10))}
            >
              +
            </button>
          </div>

          <button
            type="button"
            data-testid="fullscreen-rotate-btn"
            className={`btn btn--sm ${rotated ? 'btn--cyan' : 'btn--glass'}`}
            onClick={() => setRotated((r) => !r)}
            aria-pressed={rotated}
          >
            <RotateIcon size={16} />
            <span>{rotated ? '90° On' : 'Rotate'}</span>
          </button>

          <button
            type="button"
            className="btn btn--glass btn--sm"
            onClick={() => onEdit(banner)}
          >
            <EditIcon size={15} />
            <span>Edit</span>
          </button>
        </div>
      </div>
    </div>
  );
}
