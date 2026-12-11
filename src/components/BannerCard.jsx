import React from 'react';
import { ANIMATION_MODES, PLAYBACK_STATES } from '../engine/animationModes.js';
import { GlassCard } from './GlassCard.jsx';
import { CopyIcon, EditIcon, FullscreenIcon, TrashIcon } from './Icons.jsx';
import { LedStage } from './LedStage.jsx';

export function BannerCard({
  banner,
  onPlayFullscreen,
  onEdit,
  onDuplicate,
  onDelete,
  reducedMotion = false,
}) {
  const modeLabel =
    ANIMATION_MODES.find((m) => m.id === banner.animationMode)?.label || banner.animationMode;

  return (
    <GlassCard padding="14px" interactive style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <LedStage
        banner={banner}
        height={102}
        fontScale={0.5}
        playbackState={PLAYBACK_STATES.PLAYING}
        reducedMotion={reducedMotion}
        borderRadius={16}
        onClick={() => onPlayFullscreen(banner)}
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: '0.96rem',
              color: 'var(--text-primary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {banner.text}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            {modeLabel} • {banner.fontSize}px • Speed {banner.speed}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', minWidth: 0 }}>
        <button
          type="button"
          className="btn btn--primary btn--sm"
          style={{ flex: '1 1 110px', minWidth: 0 }}
          onClick={() => onPlayFullscreen(banner)}
        >
          <FullscreenIcon size={15} />
          <span>Display</span>
        </button>

        <button
          type="button"
          className="btn btn--glass btn--sm"
          onClick={() => onEdit(banner)}
          aria-label={`Edit ${banner.text}`}
        >
          <EditIcon size={15} />
          <span>Edit</span>
        </button>

        <button
          type="button"
          className="btn btn--glass btn--sm"
          onClick={() => onDuplicate(banner)}
          aria-label={`Duplicate ${banner.text}`}
          title="Duplicate"
        >
          <CopyIcon size={15} />
        </button>

        <button
          type="button"
          className="btn btn--danger btn--sm"
          onClick={() => onDelete(banner)}
          aria-label={`Delete ${banner.text}`}
          title="Delete"
        >
          <TrashIcon size={15} />
        </button>
      </div>
    </GlassCard>
  );
}
