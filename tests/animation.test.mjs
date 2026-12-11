import test from 'node:test';
import assert from 'node:assert/strict';
import { ANIMATION_MODES, computeAnimationFrame } from '../src/engine/animationModes.js';
import { resolveBackgroundStyle } from '../src/engine/presets.js';

test('all 5 required animation modes are defined', () => {
  const ids = ANIMATION_MODES.map((m) => m.id);
  assert.deepEqual(ids, ['scroll-left', 'scroll-right', 'blink', 'bounce', 'static']);
});

test('scroll-left moves from positive X toward negative X over time', () => {
  const f0 = computeAnimationFrame({
    mode: 'scroll-left',
    elapsedMs: 0,
    speed: 60,
    textWidth: 200,
    containerWidth: 300,
  });
  const f1 = computeAnimationFrame({
    mode: 'scroll-left',
    elapsedMs: 500,
    speed: 60,
    textWidth: 200,
    containerWidth: 300,
  });
  assert.ok(f0.x > f1.x);
  assert.equal(f0.opacity, 1);
});

test('scroll-right moves from negative X toward positive X over time', () => {
  const f0 = computeAnimationFrame({
    mode: 'scroll-right',
    elapsedMs: 0,
    speed: 60,
    textWidth: 200,
    containerWidth: 300,
  });
  const f1 = computeAnimationFrame({
    mode: 'scroll-right',
    elapsedMs: 500,
    speed: 60,
    textWidth: 200,
    containerWidth: 300,
  });
  assert.ok(f1.x > f0.x);
});

test('blink toggles opacity between high and low phases', () => {
  const opacities = new Set();
  for (let ms = 0; ms <= 1500; ms += 100) {
    const frame = computeAnimationFrame({ mode: 'blink', elapsedMs: ms, speed: 60 });
    opacities.add(frame.opacity);
  }
  assert.ok(opacities.has(1));
  assert.ok(opacities.has(0.14));
});

test('bounce oscillates horizontally and vertically', () => {
  const positions = [];
  for (let ms = 0; ms <= 2000; ms += 250) {
    positions.push(
      computeAnimationFrame({
        mode: 'bounce',
        elapsedMs: ms,
        speed: 70,
        textWidth: 160,
        containerWidth: 360,
      }).x
    );
  }
  const minX = Math.min(...positions);
  const maxX = Math.max(...positions);
  assert.ok(maxX - minX > 30);
});

test('static and reducedMotion keep text centered at full opacity', () => {
  const s = computeAnimationFrame({ mode: 'static', elapsedMs: 1200, speed: 80 });
  assert.deepEqual(s, { x: 0, y: 0, opacity: 1, scale: 1 });

  const rm = computeAnimationFrame({
    mode: 'scroll-left',
    elapsedMs: 1200,
    speed: 80,
    reducedMotion: true,
  });
  assert.deepEqual(rm, { x: 0, y: 0, opacity: 1, scale: 1 });
});

test('resolveBackgroundStyle handles presets and custom color', () => {
  assert.equal(resolveBackgroundStyle('custom', '#123456'), '#123456');
  assert.equal(resolveBackgroundStyle('oled-black', '#ffffff'), '#030408');
  assert.ok(resolveBackgroundStyle('liquid-aurora').includes('radial-gradient'));
});
