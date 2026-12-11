import React, { useMemo, useRef } from 'react';
import { PLAYBACK_STATES } from '../engine/animationModes.js';
import { resolveBackgroundStyle } from '../engine/presets.js';
import { useLedAnimation } from '../engine/useLedAnimation.js';

function getGlowShadow(color, intensity) {
  if (intensity === 'low') {
    return `0 0 6px ${color}99`;
  }
  if (intensity === 'medium') {
    return `0 0 8px ${color}cc, 0 0 18px ${color}55`;
  }
  return `0 0 8px #ffffff99, 0 0 18px ${color}cc`;
}

export function LedStage({
  banner,
  playbackState = PLAYBACK_STATES.PLAYING,
  height = 176,
  fontScale = 1,
  rotated = false,
  reducedMotion = false,
  borderRadius = 20,
  className = '',
  onClick,
}) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  const effectiveText = banner?.text?.trim() ? banner.text : 'TAP TO ENTER LED TEXT ⚡';
  const computedFontSize = Math.max(18, Math.round((banner?.fontSize || 72) * fontScale));

  useLedAnimation({
    containerRef,
    textRef,
    animationMode: banner?.animationMode || 'scroll-left',
    speed: banner?.speed || 55,
    playbackState,
    text: effectiveText,
    fontSize: computedFontSize,
    reducedMotion,
  });

  const backgroundStyle = useMemo(
    () => resolveBackgroundStyle(banner?.backgroundMode, banner?.backgroundColor),
    [banner?.backgroundMode, banner?.backgroundColor]
  );

  const textShadow = useMemo(
    () => getGlowShadow(banner?.textColor || '#22d3ee', banner?.glowIntensity || 'high'),
    [banner?.textColor, banner?.glowIntensity]
  );

  const wrapperStyle = rotated
    ? {
        position: 'relative',
        width: '100dvh',
        height: '100vw',
        transform: 'rotate(90deg)',
        transformOrigin: 'center center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: backgroundStyle,
        flexShrink: 0,
      }
    : {
        position: 'relative',
        width: '100%',
        minWidth: 0,
        maxWidth: '100%',
        height: typeof height === 'number' ? `${height}px` : height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        contain: 'layout style paint',
        background: backgroundStyle,
        borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
        border: borderRadius === 0 ? 'none' : '1px solid rgba(255,255,255,0.16)',
        boxShadow:
          borderRadius === 0
            ? 'none'
            : 'inset 0 0 24px rgba(0, 0, 0, 0.5), 0 10px 24px rgba(0, 0, 0, 0.4)',
      };

  return (
    <div
      ref={containerRef}
      className={className}
      style={wrapperStyle}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
    >
      <span
        ref={textRef}
        style={{
          display: 'inline-block',
          whiteSpace: 'nowrap',
          fontWeight: 900,
          letterSpacing: '0.06em',
          lineHeight: 1.08,
          fontSize: `${computedFontSize}px`,
          color: banner?.textColor || '#22d3ee',
          textShadow,
          willChange: 'transform, opacity',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          padding: '0 12px',
        }}
      >
        {effectiveText}
      </span>

      {banner?.ledMatrix !== false && <div className="led-matrix-overlay" aria-hidden="true" />}
      <div className="led-scanlines" aria-hidden="true" />
    </div>
  );
}
