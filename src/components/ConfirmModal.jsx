import React from 'react';
import { GlassCard } from './GlassCard.jsx';

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = true,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(3, 5, 12, 0.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onClick={onCancel}
    >
      <GlassCard
        padding="22px"
        style={{ width: '100%', maxWidth: '390px', display: 'flex', flexDirection: 'column', gap: '14px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="confirm-modal-title" style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700 }}>
          {title}
        </h3>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {message}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
          <button type="button" className="btn btn--glass btn--sm" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            type="button"
            data-testid="confirm-modal-submit"
            className={`btn btn--sm ${danger ? 'btn--danger' : 'btn--primary'}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
