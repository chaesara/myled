import React from 'react';

export function GlassCard({
  children,
  className = '',
  glow = '',
  interactive = false,
  padding = '18px',
  style = {},
  ...rest
}) {
  const glowClass = glow ? `glass-card--glow-${glow}` : '';
  const interactiveClass = interactive ? 'glass-card--interactive' : '';

  return (
    <div
      className={`glass-card ${glowClass} ${interactiveClass} ${className}`.trim()}
      style={{ padding, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
