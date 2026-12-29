/**
 * Smooth scrolling and the shared render loop.
 *
 * Uses Lenis on desktop fine-pointer devices with responsive damping, and
 * delta-time-normalized native scroll tracking on touch devices so phones,
 * tablets, and laptops all scroll seamlessly. Also exposes resize() to keep
 * Lenis bounds synced after orientation changes or window resizing.
 */

import { SMOOTH_SCROLL } from "../config.js";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function createCamera() {
  const listeners = new Set();
  const reduced = prefersReducedMotion();
  const isTouch =
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0;

  let smoothY = window.scrollY;
  let targetY = window.scrollY;
  let velocity = 0;
  let lastNotifiedY = -1;
  let lastNotifiedVel = 0;
  let lastTime = performance.now();
  let forceEmit = true;

  let lenis = null;
  if (!isTouch && typeof window.Lenis === "function") {
    try {
      lenis = new window.Lenis({
        lerp: reduced ? 1 : SMOOTH_SCROLL.ease,
        wheelMultiplier: SMOOTH_SCROLL.wheelMultiplier,
        smoothWheel: !reduced,
        syncTouch: false,
      });
      lenis.on("scroll", (e) => {
        smoothY = e.scroll;
        targetY = e.scroll;
        velocity = e.velocity;
      });
    } catch {
      lenis = null;
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      const nextY = window.scrollY;
      targetY = nextY;
      if (!lenis) {
        velocity = nextY - smoothY;
      } else if (!lenis.isScrolling && Math.abs(nextY - smoothY) > 2) {
        smoothY = nextY;
        velocity = 0;
        forceEmit = true;
      }
    },
    { passive: true },
  );

  function emit() {
    lastNotifiedY = smoothY;
    lastNotifiedVel = velocity;
    forceEmit = false;
    for (const fn of listeners) fn(smoothY, velocity);
  }

  function tick(time) {
    const dt = Math.min((time - lastTime) / 16.667, 3);
    lastTime = time;

    if (lenis) {
      lenis.raf(time);
      if (Math.abs(velocity) < 0.01) velocity = 0;
    } else {
      const nextY = window.scrollY;
      targetY = nextY;
      const diff = targetY - smoothY;
      if (reduced || Math.abs(diff) < SMOOTH_SCROLL.epsilon) {
        smoothY = targetY;
        if (Math.abs(velocity) > 0.05) {
          velocity *= Math.pow(0.75, dt);
        } else {
          velocity = 0;
        }
      } else {
        const factor = 1 - Math.pow(1 - SMOOTH_SCROLL.touchEase, dt);
        const step = diff * factor;
        smoothY += step;
        velocity = dt > 0 ? step / dt : 0;
      }
    }

    const moved = Math.abs(smoothY - lastNotifiedY) > 0.05;
    const velChanged = Math.abs(velocity - lastNotifiedVel) > 0.05;
    if (forceEmit || moved || velChanged) {
      emit();
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  function scrollTo(target, options = {}) {
    if (reduced) {
      if (typeof target === "number") {
        window.scrollTo(0, target);
      } else if (target && typeof target.getBoundingClientRect === "function") {
        const y = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, y);
      }
      forceEmit = true;
      return;
    }

    if (lenis) {
      lenis.scrollTo(target, {
        duration: options.duration ?? 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        offset: options.offset ?? 0,
      });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (target && typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resize() {
    if (lenis && typeof lenis.resize === "function") {
      try {
        lenis.resize();
      } catch {}
    }
    smoothY = window.scrollY;
    targetY = window.scrollY;
    velocity = 0;
    forceEmit = true;
  }

  function setLocked(locked) {
    if (lenis) {
      if (locked && typeof lenis.stop === "function") lenis.stop();
      else if (!locked && typeof lenis.start === "function") lenis.start();
    }
    if (!locked) {
      smoothY = window.scrollY;
      targetY = window.scrollY;
      velocity = 0;
      forceEmit = true;
    }
  }

  function flush() {
    forceEmit = true;
  }

  return {
    reduced,
    isTouch,
    scrollTo,
    resize,
    setLocked,
    flush,
    get smoothY() {
      return smoothY;
    },
    get velocity() {
      return velocity;
    },
    onChange(fn) {
      listeners.add(fn);
      forceEmit = true;
      return () => listeners.delete(fn);
    },
  };
}

/**
 * Progress of a pinned section (0..1) from a smoothed Y.
 * Accepts optional pre-cached metrics to avoid forced layout reads per frame.
 */
export function journeyProgress(smoothY, journeyEl, metrics) {
  const top = metrics ? metrics.top : journeyEl.offsetTop;
  const height = metrics ? metrics.height : journeyEl.offsetHeight;
  const viewH = metrics ? metrics.viewH : window.innerHeight;
  const total = height - viewH;
  if (total <= 0) return smoothY > top ? 1 : 0;
  return Math.min(1, Math.max(0, (smoothY - top) / total));
}
