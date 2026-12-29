/**
 * Frame sequence loader and canvas renderer.
 *
 * Pre-decodes every JPEG off the main thread before inserting it into the
 * frame cache so scrubbing never hitches. NEVER writes inline px width/height
 * onto the canvas element — CSS owns 100% display sizing so resizing, rotating,
 * or switching devices can never trap the canvas at a half-screen size.
 */

import { SEQUENCE, JOURNEY, MAX_DPR, MAX_CANVAS_WIDTH } from "../config.js";

export function frameSrc(index, config = SEQUENCE) {
  const n = String(index + 1).padStart(config.padding, "0");
  const prefix = config.prefix || "frame-";
  return `${config.path}${prefix}${n}.${config.extension}`;
}

export function createSequence(config = SEQUENCE) {
  const frames = new Array(config.frameCount).fill(null);
  const inFlight = new Array(config.frameCount).fill(null);
  const failed = new Set();
  const listeners = new Set();
  let loadedCount = 0;
  let settledCount = 0;
  let started = false;
  let bgPromise = null;

  function notify() {
    for (const fn of listeners) fn();
  }

  function load(index, priorityQueue = false) {
    if (index < 0 || index >= config.frameCount) return Promise.resolve(null);
    if (frames[index]) return Promise.resolve(frames[index]);
    if (inFlight[index]) return inFlight[index];
    if (failed.has(index)) return Promise.resolve(null);

    const attemptLoad = (resolve, retriesLeft) => {
      const img = new Image();
      img.decoding = "async";
      if (priorityQueue && "fetchPriority" in img) {
        img.fetchPriority = "high";
      }

      const finish = () => {
        if (frames[index]) {
          resolve(frames[index]);
          return;
        }
        frames[index] = img;
        inFlight[index] = null;
        loadedCount += 1;
        settledCount += 1;
        notify();
        resolve(img);
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          let settled = false;
          const done = () => {
            if (settled) return;
            settled = true;
            finish();
          };
          const timer = setTimeout(done, 350);
          img.decode().then(
            () => { clearTimeout(timer); done(); },
            () => { clearTimeout(timer); done(); },
          );
        } else {
          finish();
        }
      };

      img.onerror = () => {
        if (retriesLeft > 0) {
          setTimeout(() => attemptLoad(resolve, retriesLeft - 1), 250);
          return;
        }
        inFlight[index] = null;
        if (!failed.has(index)) {
          failed.add(index);
          settledCount += 1;
          notify();
        }
        resolve(null);
      };

      img.src = frameSrc(index, config);
    };

    const job = new Promise((resolve) => attemptLoad(resolve, 1));
    inFlight[index] = job;
    return job;
  }

  async function runQueue(indices, concurrency, priority = false) {
    let cursor = 0;
    const workerCount = Math.min(concurrency, Math.max(1, indices.length));
    const workers = Array.from({ length: workerCount }, async () => {
      while (cursor < indices.length) {
        const idx = indices[cursor];
        cursor += 1;
        if (!frames[idx] && !failed.has(idx)) {
          await load(idx, priority);
        }
      }
    });
    await Promise.all(workers);
  }

  function loadBackground() {
    if (bgPromise) return bgPromise;
    bgPromise = (async () => {
      const max = config.frameCount - 1;
      const isCompact = window.innerWidth <= 768;
      const concurrency = isCompact ? 3 : 5;

      // Pass 1: Keyframes across the entire sequence
      const keyframes = new Set([0, Math.min(max, 105), Math.min(max, 160), Math.min(max, 205), Math.min(max, 225), max]);
      for (let i = 0; i < config.frameCount; i += 10) keyframes.add(i);
      await runQueue(
        Array.from(keyframes)
          .filter((i) => i >= 0 && i <= max)
          .sort((a, b) => a - b),
        concurrency,
        true,
      );

      // Pass 2: Medium density (every 4th frame)
      const mid = [];
      for (let i = 0; i < config.frameCount; i += 4) {
        if (!frames[i] && !failed.has(i)) mid.push(i);
      }
      await runQueue(mid, concurrency, false);

      // Pass 3: Remaining frames so 100% of the sequence is decoded before opening
      const rest = [];
      for (let i = 0; i < config.frameCount; i += 1) {
        if (!frames[i] && !failed.has(i)) rest.push(i);
      }
      await runQueue(rest, concurrency, false);

      // Ensure any frames currently in flight finish before resolving
      const pending = inFlight.filter(Boolean);
      if (pending.length) await Promise.all(pending);
    })();
    return bgPromise;
  }

  function prioritizeAround(index) {
    const start = Math.max(0, index - 3);
    const end = Math.min(config.frameCount - 1, index + 6);
    for (let i = start; i <= end; i += 1) {
      if (!frames[i] && !inFlight[i] && !failed.has(i)) {
        load(i, true);
      }
    }
  }

  function start() {
    if (started) return Promise.resolve();
    started = true;
    return load(0, true);
  }

  return {
    start,
    loadBackground,
    prioritizeAround,
    get frameCount() { return config.frameCount; },
    get loadedCount() { return loadedCount; },
    get settledCount() { return settledCount; },
    get(index) { return frames[index]; },
    nearestLoaded(index) {
      const clamped = Math.max(0, Math.min(config.frameCount - 1, index));
      if (frames[clamped]) return clamped;
      for (let d = 1; d < config.frameCount; d += 1) {
        if (clamped - d >= 0 && frames[clamped - d]) return clamped - d;
        if (clamped + d < config.frameCount && frames[clamped + d]) return clamped + d;
      }
      return -1;
    },
    onProgress(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

export function createRenderer(canvas, sequence, options = {}) {
  const { alwaysCover = false } = options;
  const ctx = canvas.getContext("2d", { alpha: false });
  // Tiny offscreen canvas used for fast soft ambient fill on tall portrait screens
  const ambientCanvas = document.createElement("canvas");
  ambientCanvas.width = 48;
  ambientCanvas.height = 48;
  const ambientCtx = ambientCanvas.getContext("2d", { alpha: false });

  let currentFrame = -1;
  let lastBlendBucket = -1;
  let lastIndex = 0;
  let lastProgress = 0;

  // Ensure no inline px dimensions can ever lock the canvas smaller than its container
  canvas.style.width = "";
  canvas.style.height = "";

  function getContainerSize() {
    const parent = canvas.parentElement;
    const rect = parent ? parent.getBoundingClientRect() : null;
    const w = rect && rect.width > 0 ? rect.width : window.innerWidth;
    const h = rect && rect.height > 0 ? rect.height : window.innerHeight;
    return {
      w: Math.max(1, Math.round(w)),
      h: Math.max(1, Math.round(h)),
    };
  }

  function resize() {
    // Always clear any stray inline sizes so CSS 100% / inset:0 stays authoritative
    if (canvas.style.width) canvas.style.width = "";
    if (canvas.style.height) canvas.style.height = "";

    const { w: cssW, h: cssH } = getContainerSize();
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    const dprCap = isTouch ? Math.min(1.5, MAX_DPR) : MAX_DPR;
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    const maxDim = isTouch ? 1440 : MAX_CANVAS_WIDTH;
    const scale = Math.min(1, maxDim / Math.max(1, Math.max(cssW, cssH) * dpr));
    const nextW = Math.max(1, Math.round(cssW * dpr * scale));
    const nextH = Math.max(1, Math.round(cssH * dpr * scale));

    if (nextW === canvas.width && nextH === canvas.height && currentFrame >= 0) {
      return false;
    }

    canvas.width = nextW;
    canvas.height = nextH;
    currentFrame = -1;
    lastBlendBucket = -1;

    // Immediately redraw the current frame so resizing never leaves a blank/partial canvas
    draw(lastIndex, lastProgress, true);
    return true;
  }

  function draw(index, progress = 0, force = false) {
    lastIndex = index;
    lastProgress = progress;

    const resolved = sequence.nearestLoaded(index);
    if (resolved < 0) return;

    const cw = canvas.width;
    const chh = canvas.height;
    if (cw <= 0 || chh <= 0) return;

    const isPortraitViewport = !alwaysCover && cw / Math.max(1, chh) < 0.88;
    const revealBlend = isPortraitViewport
      ? Math.max(0, Math.min(1, (progress - 0.56) / 0.28))
      : 0;
    const blendBucket = Math.round(revealBlend * 40);

    if (!force && resolved === currentFrame && blendBucket === lastBlendBucket) return;
    const img = sequence.get(resolved);
    if (!img || !img.naturalWidth || !img.naturalHeight) return;

    const coverScale = Math.max(cw / img.naturalWidth, chh / img.naturalHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "medium";

    try {
      if (revealBlend > 0.001) {
        const aw = ambientCanvas.width;
        const ah = ambientCanvas.height;
        ambientCtx.drawImage(img, 0, 0, aw, ah);
        ctx.drawImage(ambientCanvas, 0, 0, aw, ah, 0, 0, cw, chh);
        ctx.fillStyle = "rgba(10, 9, 8, 0.72)";
        ctx.fillRect(0, 0, cw, chh);

        // Keep the full computer desk comfortably readable on tall phones & portrait tablets
        const containScale = Math.min(
          coverScale,
          Math.max(cw / img.naturalWidth, (chh * 0.6) / img.naturalHeight) * 1.06,
        );
        const eased = revealBlend * revealBlend * (3 - 2 * revealBlend);
        const activeScale = coverScale + (containScale - coverScale) * eased;
        const dw = img.naturalWidth * activeScale;
        const dh = img.naturalHeight * activeScale;
        ctx.drawImage(img, (cw - dw) * 0.5, (chh - dh) * 0.5, dw, dh);
      } else {
        const dw = img.naturalWidth * coverScale;
        const dh = img.naturalHeight * coverScale;
        ctx.drawImage(img, (cw - dw) * 0.5, (chh - dh) * 0.5, dw, dh);
      }

      currentFrame = resolved;
      lastBlendBucket = blendBucket;
    } catch {
      // Defensive guard against transient bitmap eviction on low-memory mobile browsers
    }
  }

  return { resize, draw, get currentFrame() { return currentFrame; } };
}
