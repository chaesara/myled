import React from 'react';

export function RangeSlider({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  accent = 'var(--neon-cyan)',
}) {
  const percent = ((value - min) / Math.max(1, max - min)) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <label
          htmlFor={id}
          style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}
        >
          {label}
        </label>
        <span
          style={{
            fontSize: '0.82rem',
            fontWeight: 700,
            color: '#ffffff',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)',
            padding: '2px 10px',
            borderRadius: '999px',
          }}
        >
          {value}
          {unit}
        </span>
      </div>

      <input
        id={id}
        data-testid={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: '100%',
          height: '8px',
          borderRadius: '999px',
          appearance: 'none',
          WebkitAppearance: 'none',
          outline: 'none',
          cursor: 'pointer',
          background: `linear-gradient(90deg, ${accent} 0%, ${accent} ${percent}%, rgba(255,255,255,0.14) ${percent}%, rgba(255,255,255,0.14) 100%)`,
          accentColor: accent,
        }}
      />
    </div>
  );
}
