export const NEON_COLORS = [
  { name: 'Cyber Cyan', value: '#22d3ee' },
  { name: 'Neon Green', value: '#39ff14' },
  { name: 'Electric Purple', value: '#c084fc' },
  { name: 'Plasma Pink', value: '#f472b6' },
  { name: 'Hot Crimson', value: '#fb7185' },
  { name: 'Solar Amber', value: '#facc15' },
  { name: 'Hyper Blue', value: '#60a5fa' },
  { name: 'Pure Ice', value: '#f8fafc' },
];

export const BACKGROUND_PRESETS = [
  {
    id: 'liquid-aurora',
    name: 'Liquid Aurora',
    preview: 'linear-gradient(135deg, #2e1065 0%, #090d1f 50%, #083344 100%)',
    css: 'radial-gradient(circle at 20% 20%, rgba(168, 85, 247, 0.42), transparent 55%), radial-gradient(circle at 82% 80%, rgba(34, 211, 238, 0.36), transparent 55%), radial-gradient(circle at 50% 100%, rgba(57, 255, 20, 0.16), transparent 50%), #050712',
  },
  {
    id: 'oled-black',
    name: 'OLED Pitch',
    preview: '#030408',
    css: '#030408',
  },
  {
    id: 'cyber-matrix',
    name: 'Cyber Emerald',
    preview: 'linear-gradient(135deg, #042f2e 0%, #050816 55%, #052e16 100%)',
    css: 'radial-gradient(circle at 25% 25%, rgba(57, 255, 20, 0.24), transparent 55%), radial-gradient(circle at 80% 75%, rgba(34, 211, 238, 0.25), transparent 55%), #040b0e',
  },
  {
    id: 'purple-haze',
    name: 'Ultraviolet',
    preview: 'linear-gradient(135deg, #3b0764 0%, #090b18 60%, #172554 100%)',
    css: 'radial-gradient(circle at 25% 25%, rgba(192, 132, 252, 0.38), transparent 58%), radial-gradient(circle at 75% 75%, rgba(96, 165, 250, 0.28), transparent 55%), #080614',
  },
  {
    id: 'neon-dusk',
    name: 'Synth Dusk',
    preview: 'linear-gradient(125deg, #4c0519 0%, #0d1329 55%, #083344 100%)',
    css: 'radial-gradient(circle at 20% 30%, rgba(244, 114, 182, 0.34), transparent 55%), radial-gradient(circle at 82% 70%, rgba(34, 211, 238, 0.3), transparent 55%), #0b0816',
  },
  {
    id: 'custom',
    name: 'Custom Solid',
    preview: 'conic-gradient(from 90deg, #a855f7, #22d3ee, #39ff14, #a855f7)',
    css: null,
  },
];

export function resolveBackgroundStyle(backgroundMode, backgroundColor = '#05060d') {
  if (backgroundMode === 'custom') {
    return backgroundColor || '#05060d';
  }
  const found = BACKGROUND_PRESETS.find((item) => item.id === backgroundMode);
  return found?.css || BACKGROUND_PRESETS[0].css;
}

export const QUICK_TEMPLATES = [
  {
    id: 'tpl-concert',
    title: 'Concert Glow',
    subtitle: 'High-energy crowd sign',
    config: {
      text: 'MAKE SOME NOISE TONIGHT! 🔥🎶',
      textColor: '#39ff14',
      backgroundMode: 'liquid-aurora',
      backgroundColor: '#05060d',
      fontSize: 84,
      speed: 68,
      animationMode: 'scroll-left',
      ledMatrix: true,
      glowIntensity: 'high',
    },
  },
  {
    id: 'tpl-airport',
    title: 'Airport Pickup',
    subtitle: 'Clear arrival signboard',
    config: {
      text: 'ARRIVAL PICKUP • ALEX M. ✈️',
      textColor: '#22d3ee',
      backgroundMode: 'oled-black',
      backgroundColor: '#030408',
      fontSize: 76,
      speed: 50,
      animationMode: 'scroll-left',
      ledMatrix: true,
      glowIntensity: 'high',
    },
  },
  {
    id: 'tpl-dj',
    title: 'Party / DJ Booth',
    subtitle: 'Strobe neon request',
    config: {
      text: 'DROP THE BASS ⚡💜',
      textColor: '#c084fc',
      backgroundMode: 'purple-haze',
      backgroundColor: '#080614',
      fontSize: 82,
      speed: 75,
      animationMode: 'blink',
      ledMatrix: true,
      glowIntensity: 'high',
    },
  },
  {
    id: 'tpl-store',
    title: 'Storefront Open',
    subtitle: 'Steady window neon',
    config: {
      text: 'OPEN NOW • WELCOME ✨',
      textColor: '#39ff14',
      backgroundMode: 'cyber-matrix',
      backgroundColor: '#040b0e',
      fontSize: 70,
      speed: 45,
      animationMode: 'static',
      ledMatrix: true,
      glowIntensity: 'medium',
    },
  },
];

export const QUICK_PHRASES = ['⚡', '🔥', '💜', '🚀', '✨', '🎶', 'VIP', 'LIVE'];
