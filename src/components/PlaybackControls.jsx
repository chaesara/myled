import React from 'react';
import { PLAYBACK_STATES } from '../engine/animationModes.js';
import { PauseIcon, PlayIcon, StopIcon } from './Icons.jsx';

export function PlaybackControls({
  playbackState,
  onPlay,
  onPause,
  onStop,
  compact = false,
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '6px' : '8px',
        flexWrap: 'wrap',
      }}
      role="group"
      aria-label="Playback controls"
    >
      <button
        type="button"
        data-testid="playback-play"
        className={`btn ${compact ? 'btn--sm' : ''} ${
          playbackState === PLAYBACK_STATES.PLAYING ? 'btn--primary' : 'btn--glass'
        }`}
        onClick={onPlay}
        aria-pressed={playbackState === PLAYBACK_STATES.PLAYING}
      >
        <PlayIcon size={16} />
        <span>Play</span>
      </button>

      <button
        type="button"
        data-testid="playback-pause"
        className={`btn ${compact ? 'btn--sm' : ''} ${
          playbackState === PLAYBACK_STATES.PAUSED ? 'btn--cyan' : 'btn--glass'
        }`}
        onClick={onPause}
        aria-pressed={playbackState === PLAYBACK_STATES.PAUSED}
      >
        <PauseIcon size={16} />
        <span>Pause</span>
      </button>

      <button
        type="button"
        data-testid="playback-stop"
        className={`btn ${compact ? 'btn--sm' : ''} ${
          playbackState === PLAYBACK_STATES.STOPPED ? 'btn--danger' : 'btn--glass'
        }`}
        onClick={onStop}
        aria-pressed={playbackState === PLAYBACK_STATES.STOPPED}
      >
        <StopIcon size={16} />
        <span>Stop</span>
      </button>
    </div>
  );
}
