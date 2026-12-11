import React from 'react';
import { ANIMATION_MODES, PLAYBACK_STATES } from '../engine/animationModes.js';
import { BACKGROUND_PRESETS, QUICK_PHRASES } from '../engine/presets.js';
import { ColorPicker } from '../components/ColorPicker.jsx';
import { GlassCard } from '../components/GlassCard.jsx';
import { FullscreenIcon, PlusCircleIcon, SaveIcon } from '../components/Icons.jsx';
import { LedStage } from '../components/LedStage.jsx';
import { PlaybackControls } from '../components/PlaybackControls.jsx';
import { RangeSlider } from '../components/RangeSlider.jsx';

export function CreateBanner({
  draft,
  isEditingExisting,
  playbackState,
  onPlaybackChange,
  onChangeDraft,
  onSaveBanner,
  onSaveAsNew,
  onResetNew,
  onLaunchFullscreen,
  reducedMotion,
}) {
  const updateField = (field, value) => {
    onChangeDraft((prev) => ({ ...prev, [field]: value }));
  };

  const appendPhrase = (chip) => {
    onChangeDraft((prev) => {
      const base = prev.text || '';
      const sep = base.length === 0 || base.endsWith(' ') ? '' : ' ';
      return { ...prev, text: `${base}${sep}${chip}` };
    });
  };

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <header className="page-header">
        <div>
          <h1 className="page-title">{isEditingExisting ? 'Edit LED Banner' : 'Create LED Banner'}</h1>
          <p className="page-subtitle">Real-time neon matrix customization</p>
        </div>

        {isEditingExisting && (
          <button
            type="button"
            data-testid="create-new-blank"
            className="btn btn--glass btn--sm"
            onClick={onResetNew}
          >
            <PlusCircleIcon size={15} />
            <span>New Blank</span>
          </button>
        )}
      </header>

      {/* Real-time Preview Card */}
      <GlassCard glow="purple" padding="14px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            REAL-TIME PREVIEW
          </span>
          <span className="glass-badge">
            <span
              className="glass-badge__dot"
              style={{
                background:
                  playbackState === PLAYBACK_STATES.PLAYING
                    ? 'var(--neon-green)'
                    : playbackState === PLAYBACK_STATES.PAUSED
                      ? 'var(--neon-cyan)'
                      : 'var(--danger)',
              }}
            />
            <span style={{ textTransform: 'capitalize' }}>{playbackState}</span>
          </span>
        </div>

        <LedStage
          banner={draft}
          height={158}
          fontScale={0.78}
          playbackState={playbackState}
          reducedMotion={reducedMotion}
          onClick={() => onLaunchFullscreen(draft)}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          <PlaybackControls
            compact
            playbackState={playbackState}
            onPlay={() => onPlaybackChange(PLAYBACK_STATES.PLAYING)}
            onPause={() => onPlaybackChange(PLAYBACK_STATES.PAUSED)}
            onStop={() => onPlaybackChange(PLAYBACK_STATES.STOPPED)}
          />

          <button
            type="button"
            data-testid="create-launch-fullscreen"
            className="btn btn--cyan btn--sm"
            onClick={() => onLaunchFullscreen(draft)}
          >
            <FullscreenIcon size={16} />
            <span>Fullscreen</span>
          </button>
        </div>
      </GlassCard>

      {/* Text Input & Quick Chips */}
      <GlassCard padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <label htmlFor="banner-text-input" style={{ fontWeight: 700, fontSize: '0.94rem' }}>
            Banner Text
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {(draft.text || '').length}/140
            </span>
            {draft.text && (
              <button
                type="button"
                className="btn btn--glass btn--sm"
                style={{ minHeight: '28px', padding: '2px 10px', fontSize: '0.75rem' }}
                onClick={() => updateField('text', '')}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <input
          id="banner-text-input"
          data-testid="banner-text-input"
          type="text"
          maxLength={140}
          className="glass-input"
          placeholder="Type your LED message here..."
          value={draft.text}
          onChange={(e) => updateField('text', e.target.value)}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginRight: '2px' }}>
            Quick add:
          </span>
          {QUICK_PHRASES.map((chip) => (
            <button
              key={chip}
              type="button"
              className="btn btn--glass btn--sm"
              style={{ minHeight: '30px', padding: '4px 10px', fontSize: '0.8rem' }}
              onClick={() => appendPhrase(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Animation Mode & Sliders */}
      <GlassCard padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontWeight: 700, fontSize: '0.94rem' }}>Animation Effect</span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {ANIMATION_MODES.map((mode) => {
              const active = draft.animationMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  data-testid={`mode-${mode.id}`}
                  className={`btn btn--sm ${active ? 'btn--primary' : 'btn--glass'}`}
                  aria-pressed={active}
                  onClick={() => updateField('animationMode', mode.id)}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid-2">
          <RangeSlider
            id="font-size-slider"
            label="Font Size"
            min={24}
            max={140}
            step={2}
            unit="px"
            value={draft.fontSize}
            onChange={(val) => updateField('fontSize', val)}
            accent="var(--neon-purple)"
          />

          <RangeSlider
            id="speed-slider"
            label="Animation Speed"
            min={10}
            max={100}
            step={1}
            unit="%"
            value={draft.speed}
            onChange={(val) => updateField('speed', val)}
            accent="var(--neon-cyan)"
          />
        </div>
      </GlassCard>

      {/* Color & Background Customization */}
      <GlassCard padding="16px" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <ColorPicker
          label="LED Text Color"
          value={draft.textColor}
          onChange={(val) => updateField('textColor', val)}
          testIdPrefix="text-color"
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Background Style
          </span>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))', gap: '9px' }}>
            {BACKGROUND_PRESETS.map((bg) => {
              const active = draft.backgroundMode === bg.id;
              return (
                <button
                  key={bg.id}
                  type="button"
                  data-testid={`bg-preset-${bg.id}`}
                  aria-pressed={active}
                  onClick={() => updateField('backgroundMode', bg.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '14px',
                    border: active
                      ? '1.5px solid var(--neon-cyan)'
                      : '1px solid rgba(255,255,255,0.14)',
                    background: active ? 'rgba(34, 211, 238, 0.14)' : 'rgba(255,255,255,0.05)',
                    color: 'var(--text-primary)',
                    fontFamily: 'inherit',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: bg.id === 'custom' ? draft.backgroundColor : bg.preview,
                      border: '1px solid rgba(255,255,255,0.32)',
                    }}
                  />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {bg.name}
                  </span>
                </button>
              );
            })}
          </div>

          {draft.backgroundMode === 'custom' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
              <label
                htmlFor="custom-bg-color"
                style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}
              >
                Pick Custom Background:
              </label>
              <input
                id="custom-bg-color"
                data-testid="custom-bg-color"
                type="color"
                value={draft.backgroundColor || '#05060d'}
                onChange={(e) => updateField('backgroundColor', e.target.value)}
                style={{
                  width: '44px',
                  height: '34px',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: '10px',
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              />
            </div>
          )}
        </div>

        {/* Matrix & Glow Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            paddingTop: '6px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <button
            type="button"
            data-testid="toggle-matrix"
            className={`btn btn--sm ${draft.ledMatrix ? 'btn--cyan' : 'btn--glass'}`}
            onClick={() => updateField('ledMatrix', !draft.ledMatrix)}
          >
            <span>LED Matrix: {draft.ledMatrix ? 'ON' : 'OFF'}</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Glow:</span>
            {['low', 'medium', 'high'].map((level) => (
              <button
                key={level}
                type="button"
                data-testid={`glow-${level}`}
                className={`btn btn--sm ${draft.glowIntensity === level ? 'btn--primary' : 'btn--glass'}`}
                style={{ minHeight: '32px', padding: '4px 11px', textTransform: 'capitalize' }}
                onClick={() => updateField('glowIntensity', level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Primary Save / Fullscreen Action Bar */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          type="button"
          data-testid="save-banner-btn"
          className="btn btn--primary"
          style={{ flex: '1 1 180px' }}
          onClick={onSaveBanner}
        >
          <SaveIcon size={18} />
          <span>{isEditingExisting ? 'Update Banner' : 'Save Banner'}</span>
        </button>

        {isEditingExisting && (
          <button
            type="button"
            data-testid="save-as-new-btn"
            className="btn btn--glass"
            onClick={onSaveAsNew}
          >
            <PlusCircleIcon size={18} />
            <span>Save as New</span>
          </button>
        )}

        <button
          type="button"
          className="btn btn--cyan"
          style={{ flex: '1 1 150px' }}
          onClick={() => onLaunchFullscreen(draft)}
        >
          <FullscreenIcon size={18} />
          <span>Go Fullscreen</span>
        </button>
      </div>
    </div>
  );
}
