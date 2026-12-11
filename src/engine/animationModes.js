export const ANIMATION_MODES = [
  {
    id: 'scroll-left',
    label: 'Scroll Left',
    shortLabel: 'Left',
    description: 'Continuous marquee scrolling left',
  },
  {
    id: 'scroll-right',
    label: 'Scroll Right',
    shortLabel: 'Right',
    description: 'Continuous marquee scrolling right',
  },
  {
    id: 'blink',
    label: 'Blink',
    shortLabel: 'Blink',
    description: 'High-contrast neon pulse & flash',
  },
  {
    id: 'bounce',
    label: 'Bounce',
    shortLabel: 'Bounce',
    description: 'Smooth ping-pong rebound across stage',
  },
  {
    id: 'static',
    label: 'Static',
    shortLabel: 'Static',
    description: 'Centered steady neon signboard',
  },
];

export const PLAYBACK_STATES = {
  PLAYING: 'playing',
  PAUSED: 'paused',
  STOPPED: 'stopped',
};

/**
 * Computes deterministic LED text transform and opacity for any animation mode.
 * Coordinates are relative to a centered text element inside the container.
 */
export function computeAnimationFrame({
  mode = 'scroll-left',
  elapsedMs = 0,
  speed = 55,
  textWidth = 300,
  containerWidth = 400,
  reducedMotion = false,
}) {
  const safeContainer = Math.max(120, containerWidth);
  const safeText = Math.max(40, textWidth);
  const clampedSpeed = Math.min(100, Math.max(10, Number(speed) || 55));

  if (reducedMotion || mode === 'static') {
    return { x: 0, y: 0, opacity: 1, scale: 1 };
  }

  const seconds = Math.max(0, elapsedMs) / 1000;
  // Pixels per second: 48 px/s at speed 10 up to 440 px/s at speed 100
  const pxPerSecond = 20 + clampedSpeed * 4.2;

  if (mode === 'scroll-left' || mode === 'scroll-right') {
    const span = safeContainer + safeText + 48;
    const distance = (seconds * pxPerSecond) % span;
    const startOffset = safeContainer / 2 + safeText / 2 + 24;
    const x = mode === 'scroll-left' ? startOffset - distance : -startOffset + distance;
    return { x, y: 0, opacity: 1, scale: 1 };
  }

  if (mode === 'blink') {
    // 0.7 Hz at speed 10 up to 4.5 Hz at speed 100
    const frequency = 0.4 + (clampedSpeed / 100) * 3.8;
    const phase = (seconds * frequency) % 1;
    // Crisp LED pulse with soft trailing glow
    const opacity = phase < 0.56 ? 1 : 0.14;
    const scale = phase < 0.56 ? 1.02 : 0.99;
    return { x: 0, y: 0, opacity, scale };
  }

  if (mode === 'bounce') {
    const overflow = Math.max(0, (safeText - safeContainer) / 2);
    const travel = overflow > 12 ? overflow + 24 : Math.max(24, (safeContainer - safeText) / 2 - 16);
    const periodSeconds = Math.max(0.7, (travel * 4) / (pxPerSecond * 0.95));
    const cycle = (seconds % periodSeconds) / periodSeconds; // 0..1
    // Triangle wave from -1 to +1
    const tri = cycle < 0.5 ? cycle * 4 - 1 : 3 - cycle * 4;
    const x = tri * travel;
    // Subtle vertical hop synchronized with edges
    const y = -Math.abs(Math.sin(cycle * Math.PI * 2)) * 6;
    return { x, y, opacity: 1, scale: 1 };
  }

  return { x: 0, y: 0, opacity: 1, scale: 1 };
}
