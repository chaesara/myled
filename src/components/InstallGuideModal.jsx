import React from 'react';
import { GlassCard } from './GlassCard.jsx';
import { CloseIcon } from './Icons.jsx';

export function InstallGuideModal({ open, isIosSafari, onClose }) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 115,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px',
        background: 'rgba(3, 5, 12, 0.76)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onClick={onClose}
    >
      <GlassCard
        glow="cyan"
        padding="20px"
        style={{
          width: '100%',
          maxWidth: '410px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <h3 id="install-guide-title" style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Install CSR LED on Mobile
          </h3>
          <button
            type="button"
            className="btn btn--glass btn--icon"
            style={{ width: '34px', minHeight: '34px' }}
            onClick={onClose}
            aria-label="Close install guide"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '0.86rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
          }}
        >
          <strong style={{ color: '#ffffff' }}>
            {isIosSafari ? 'iPhone / iPad (Safari):' : 'iPhone (Safari) & Android (Chrome):'}
          </strong>
          <ol style={{ margin: '8px 0 0', paddingLeft: '18px' }}>
            <li>
              <strong>iPhone Safari:</strong> Tap the <strong>Share</strong> icon (square with up arrow) at the bottom, then tap <strong>Add to Home Screen</strong>.
            </li>
            <li style={{ marginTop: '6px' }}>
              <strong>Android Chrome:</strong> Tap the <strong>⋮</strong> menu in the top-right corner, then tap <strong>Install App</strong> or <strong>Add to Home screen</strong>.
            </li>
          </ol>
        </div>

        <button type="button" className="btn btn--primary btn--sm" onClick={onClose}>
          Got It
        </button>
      </GlassCard>
    </div>
  );
}
