import { useEffect, useRef, useState } from 'react';
import { computeAnimationFrame, PLAYBACK_STATES } from './animationModes.js';

export function useLedAnimation({
  containerRef,
  textRef,
  animationMode = 'scroll-left',
  speed = 55,
  playbackState = PLAYBACK_STATES.PLAYING,
  text = '',
  fontSize = 72,
  reducedMotion = false,
}) {
  const elapsedRef = useRef(0);
  const lastFrameTimeRef = useRef(null);
  const dimsRef = useRef({ containerWidth: 320, textWidth: 260 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [containerRef]);

  useEffect(() => {
    const measure = () => {
      const cw = containerRef.current?.clientWidth || 320;
      const tw = textRef.current?.offsetWidth || 240;
      dimsRef.current = { containerWidth: cw, textWidth: tw };
    };

    measure();

    let observer = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      if (containerRef.current) observer.observe(containerRef.current);
      if (textRef.current) observer.observe(textRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [containerRef, textRef, text, fontSize, animationMode]);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return undefined;

    const applyFrame = (frame) => {
      el.style.transform = `translate3d(${frame.x.toFixed(1)}px, ${frame.y.toFixed(1)}px, 0) scale(${frame.scale.toFixed(3)})`;
      el.style.opacity = String(frame.opacity);
    };

    if (playbackState === PLAYBACK_STATES.STOPPED) {
      elapsedRef.current = 0;
      lastFrameTimeRef.current = null;
      applyFrame({ x: 0, y: 0, opacity: 1, scale: 1 });
      return undefined;
    }

    if (
      !isVisible ||
      playbackState === PLAYBACK_STATES.PAUSED ||
      reducedMotion ||
      animationMode === 'static'
    ) {
      lastFrameTimeRef.current = null;
      if (reducedMotion || animationMode === 'static') {
        applyFrame({ x: 0, y: 0, opacity: 1, scale: 1 });
      }
      return undefined;
    }

    let rafId = 0;

    const tick = (now) => {
      if (document.visibilityState === 'hidden') {
        lastFrameTimeRef.current = null;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now;
      }
      const dt = Math.min(80, Math.max(0, now - lastFrameTimeRef.current));
      lastFrameTimeRef.current = now;
      elapsedRef.current += dt;

      const frame = computeAnimationFrame({
        mode: animationMode,
        elapsedMs: elapsedRef.current,
        speed,
        textWidth: dimsRef.current.textWidth,
        containerWidth: dimsRef.current.containerWidth,
        reducedMotion,
      });

      applyFrame(frame);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameTimeRef.current = null;
    };
  }, [textRef, animationMode, speed, playbackState, reducedMotion, isVisible]);

  const resetPhase = () => {
    elapsedRef.current = 0;
    lastFrameTimeRef.current = null;
    if (textRef.current) {
      textRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
      textRef.current.style.opacity = '1';
    }
  };

  return { resetPhase };
}
