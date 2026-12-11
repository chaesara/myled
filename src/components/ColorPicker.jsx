import React from 'react';
import { NEON_COLORS } from '../engine/presets.js';

export function ColorPicker({ label, value, onChange, swatches = NEON_COLORS, testIdPrefix = 'color' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {label}
        </span>
        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            color: value,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            padding: '3px 9px',
            borderRadius: '999px',
          }}
        >
          {String(value).toUpperCase()}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '9px', flexWrap: 'wrap' }}>
        {swatches.map((swatch) => {
          const isSelected = value?.toLowerCase() === swatch.value.toLowerCase();
          return (
            <button
              key={swatch.value}
              type="button"
              data-testid={`${testIdPrefix}-swatch-${swatch.value.replace('#', '')}`}
              title={swatch.name}
              aria-label={`Select ${swatch.name}`}
              aria-pressed={isSelected}
              onClick={() => onChange(swatch.value)}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: isSelected ? '2.5px solid #ffffff' : '1.5px solid rgba(255,255,255,0.22)',
                background: swatch.value,
                boxShadow: isSelected
                  ? `0 0 16px ${swatch.value}, 0 0 0 3px rgba(255,255,255,0.22)`
                  : `0 0 10px ${swatch.value}55`,
                cursor: 'pointer',
                transition: 'transform 160ms ease, box-shadow 160ms ease',
                transform: isSelected ? 'scale(1.1)' : 'scale(1)',
              }}
            />
          );
        })}

        <label
          title="Custom color"
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '34px',
            padding: '0 12px',
            borderRadius: '999px',
            border: '1px dashed rgba(255,255,255,0.3)',
            background: 'rgba(255,255,255,0.06)',
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            cursor: 'pointer',
          }}
        >
          Custom
          <input
            type="color"
            data-testid={`${testIdPrefix}-custom-input`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label} custom picker`}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0,
              width: '100%',
              height: '100%',
              cursor: 'pointer',
            }}
          />
        </label>
      </div>
    </div>
  );
}
