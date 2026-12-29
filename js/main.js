/**
 * Boot sequence.
 *
 *   loader -> poster + pre-decoded frame sequences -> camera loop starts
 *
 * Responsive across phones, tablets, laptops, and desktops:
 *   - ResizeObserver on #stage and #portrait-stage + window/visualViewport
 *     resize + orientationchange immediately keep canvases full-bleed,
 *     update cached section metrics, and resync Lenis bounds.
 *   - Canvas dolly scale keeps a subtle bleed margin so fast scroll drift
 *     never exposes an empty gap along the top/bottom edge.
 */

import { JOURNEY, SEQUENCE, PORTRAIT_SEQUENCE } from "./config.js";
import { createCamera, journeyProgress, prefersReducedMotion } from "./core/scroll.js";
import { createSequence, createRenderer } from "./core/sequence.js";
import { createChoreography } from "./core/choreo.js";
import { createAudio } from "./core/audio.js";
import { createLoader } from "./ui/loader.js";
import { createChapters } from "./ui/chapters.js";
import { createCursor } from "./ui/cursor.js";
import { createDebug } from "./ui/debug.js";
import { createSoundControl, attachHoverBlips } from "./ui/sound.js";
import { renderContent, renderBeats } from "./ui/content.js";
import { createReveal } from "./ui/reveal.js";
import { initMeteors } from "./ui/meteors.js";

// Always start from the top on page load / refresh
if (window.history.scrollRestoration) {
  window.history.scrollRestoration = "manual";
}
if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname);
}
window.scrollTo(0, 0);

const journeyEl = document.getElementById("journey");
const stageEl = document.getElementById("stage");
const canvas = document.getElementById("film");
const beatLayer = document.getElementById("beats");
const indicator = document.getElementById("scroll-indicator");

// Section 2: Portrait rotation sequence
const portraitEl = document.getElementById("portrait-section");
const portraitStageEl = document.getElementById("portrait-stage");
const portraitCanvas = document.getElementById("portrait-film");
const portraitTitles = document.getElementById("portrait-titles");
const portraitChapters = Array.from(document.querySelectorAll(".portrait-chapter"));

// Start loader immediately so scroll stays locked until full preload completes
const loader = createLoader();

// Cached layout metrics — updated automatically on any resize / rotation / viewport change
const layout = {
  viewportW: document.documentElement.clientWidth || window.innerWidth,
  viewportH: window.innerHeight,
  isMobile: (document.documentElement.clientWidth || window.innerWidth) <= 768,
  isTablet: (() => {
    const w = document.documentElement.clientWidth || window.innerWidth;
    return w > 768 && w <= 1024;
  })(),
  isPortraitViewport: (document.documentElement.clientWidth || window.innerWidth) / Math.max(1, window.innerHeight) < 0.88,
  journey: { top: 0, height: 0, viewH: window.innerHeight },
  portrait: { top: 0, height: 0, viewH: window.innerHeight },
};

function getViewportSize() {
  const w = document.documentElement.clientWidth || window.innerWidth;
  const h = window.innerHeight;
  return { w: Math.max(1, Math.round(w)), h: Math.max(1, Math.round(h)) };
}

let lastAppliedHouseVh = 0;
let lastAppliedPortraitVh = 0;

function applySectionHeights() {
  const { w, h } = getViewportSize();
  const isCompact = w <= 768;
  const isTabletPortrait = w > 768 && w <= 1024 && w < h;
  const houseVh = isCompact ? JOURNEY.mobileScrollVh : isTabletPortrait ? 820 : JOURNEY.scrollVh;
  const portraitVh = isCompact ? JOURNEY.mobilePortraitScrollVh : isTabletPortrait ? 720 : JOURNEY.portraitScrollVh;
  if (houseVh !== lastAppliedHouseVh) {
    lastAppliedHouseVh = houseVh;
    journeyEl.style.height = `${houseVh}vh`;
  }
  if (portraitEl && portraitVh !== lastAppliedPortraitVh) {
    lastAppliedPortraitVh = portraitVh;
    portraitEl.style.height = `${portraitVh}vh`;
  }
}

function measureLayout() {
  const { w: vw, h: vh } = getViewportSize();
  const stageH = stageEl ? Math.max(1, Math.round(stageEl.getBoundingClientRect().height)) : vh;
  layout.viewportW = vw;
  layout.viewportH = stageH;
  layout.isMobile = vw <= 768;
  layout.isTablet = vw > 768 && vw <= 1024;
  layout.isPortraitViewport = vw / Math.max(1, stageH) < 0.88;
  layout.journey.top = journeyEl.offsetTop;
  layout.journey.height = journeyEl.offsetHeight;
  layout.journey.viewH = stageH;
  if (portraitEl) {
    const pStageH = portraitStageEl ? Math.max(1, Math.round(portraitStageEl.getBoundingClientRect().height)) : stageH;
    layout.portrait.top = portraitEl.offsetTop;
    layout.portrait.height = portraitEl.offsetHeight;
    layout.portrait.viewH = pStageH;
  }
}

applySectionHeights();

// Initialize lightweight meteors
initMeteors("meteors-container", 12);

// Static poster
const poster = document.getElementById("poster");
const posterImg = new Image();
posterImg.decoding = "async";
posterImg.src = `${SEQUENCE.path}frame-${String(JOURNEY.posterFrame).padStart(SEQUENCE.padding, "0")}.${SEQUENCE.extension}`;
posterImg.onload = () => {
  if (poster) poster.appendChild(posterImg);
};

// World
renderContent(document.getElementById("world"));
renderBeats(beatLayer);

// First Sequence (House walkthrough -> computer desk)
const sequence = createSequence(SEQUENCE);
const renderer = createRenderer(canvas, sequence);

// Second Sequence (240-frame smooth back-to-front portrait rotation)
const pSequence = portraitCanvas ? createSequence(PORTRAIT_SEQUENCE) : null;
const pRenderer = pSequence ? createRenderer(portraitCanvas, pSequence, { alwaysCover: true }) : null;

const reduced = prefersReducedMotion();
const choreography = createChoreography({
  stage: stageEl,
  beatEls: beatLayer,
  blackEdge: document.getElementById("black-edge"),
});
const camera = createCamera();
const audio = createAudio();
const chapters = createChapters({ audio, scrollTo: camera.scrollTo });
const sound = createSoundControl({ audio });
const debug = createDebug();
createCursor();
if (audio && sound) attachHoverBlips(audio);

// Visual click ripple effect (skipped under reduced motion)
if (!reduced) {
  document.addEventListener("click", (e) => {
    const ripple = document.createElement("div");
    ripple.className = "click-ripple";
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    const cleanup = () => {
      if (ripple.isConnected) ripple.remove();
    };
    ripple.addEventListener("animationend", cleanup, { once: true });
    setTimeout(cleanup, 650);
  });
}
document.addEventListener("contextmenu", (e) => e.preventDefault());

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) * 0.5;

function portraitFrameForProgress(progress2, frameCount) {
  const maxIdx = Math.max(0, frameCount - 1);
  if (maxIdx === 0) return 0;
  const startAt = Math.min(0.4, Math.max(0, PORTRAIT_SEQUENCE.revealStart ?? 0.24));
  const pivotFrame = Math.min(maxIdx, Math.max(0, PORTRAIT_SEQUENCE.lockFrame ?? Math.round(maxIdx * 0.63)));
  const lockAt = Math.min(0.99, Math.max(startAt + 0.1, PORTRAIT_SEQUENCE.lockProgress ?? 0.85));
  const p = clamp01(progress2);
  if (p <= startAt) return 0;
  if (p <= lockAt) {
    const t = (p - startAt) / (lockAt - startAt);
    // Blend linear + easeInOutSine so the head visibly turns on every scroll step
    // from back-of-head (frame 0) through profile to front-facing lock.
    const smoothT = t * 0.65 + easeInOutSine(t) * 0.35;
    return Math.round(smoothT * pivotFrame);
  }
  const tail = (p - lockAt) / (1 - lockAt);
  return Math.min(maxIdx, Math.round(pivotFrame + tail * (maxIdx - pivotFrame)));
}

let lastProgress2 = -1;
let lastTitleOpacity = -1;
let lastTitleY = -999;
let lastCanvasTransform = "";
let lastPortraitTransform = "";
let lastPortraitOpacity = -1;
let lastPortraitBlur = -1;
const chapterStates = portraitChapters.map(() => ({ opacity: -1, y: -999 }));

// Unified responsive resize handler (catches window resize, device switch, rotation, iframe resize)
let resizeRaf = 0;
let lastStageW = 0;
let lastStageH = 0;

function resizeNow() {
  resizeRaf = 0;
  applySectionHeights();
  measureLayout();
  const rect = stageEl ? stageEl.getBoundingClientRect() : null;
  lastStageW = rect ? Math.round(rect.width) : layout.viewportW;
  lastStageH = rect ? Math.round(rect.height) : layout.viewportH;
  lastCanvasTransform = "";
  lastPortraitTransform = "";
  lastPortraitOpacity = -1;
  lastPortraitBlur = -1;
  renderer.resize();
  if (pRenderer) pRenderer.resize();
  camera.resize();
  lastProgress2 = -1; // Force Section 2 redraw for new dimensions
}
function onResize() {
  if (!resizeRaf) resizeRaf = requestAnimationFrame(resizeNow);
}

window.addEventListener("resize", onResize, { passive: true });
window.addEventListener("orientationchange", () => setTimeout(onResize, 120), { passive: true });
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", onResize, { passive: true });
}
if (typeof ResizeObserver === "function") {
  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const r = entry.contentRect;
      const rw = Math.round(r.width);
      const rh = Math.round(r.height);
      if (rw !== lastStageW || rh !== lastStageH) {
        onResize();
        break;
      }
    }
  });
  if (stageEl) ro.observe(stageEl);
}
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    measureLayout();
    camera.resize();
  });
}
resizeNow();

// The single render heartbeat.
let indicatorHidden = false;
let hasPlayedTurnStart = false;
let lastPriorityFrame = -1;
let lastPortraitPriorityFrame = -1;

camera.onChange((smoothY, velocity) => {
  // --- Section 1: House Sequence ---
  const progress1 = journeyProgress(smoothY, journeyEl, layout.journey);
  const frameIndex1 = Math.max(
    0,
    Math.min(sequence.frameCount - 1, Math.round(progress1 * (sequence.frameCount - 1))),
  );

  if (Math.abs(frameIndex1 - lastPriorityFrame) >= 3) {
    lastPriorityFrame = frameIndex1;
    sequence.prioritizeAround(frameIndex1);
  }

  if (progress1 <= 1.001) {
    renderer.draw(frameIndex1, progress1);
  }

  if (!reduced && !layout.isPortraitViewport) {
    // 1.02 baseline bleed guarantees scroll drift never exposes empty edges at top/bottom
    const dolly = 1.02 + 0.04 * progress1;
    const drift = Math.max(-5, Math.min(5, velocity * 0.035));
    const nextTransform = `translate3d(0, ${drift.toFixed(2)}px, 0) scale(${dolly.toFixed(4)})`;
    if (nextTransform !== lastCanvasTransform) {
      lastCanvasTransform = nextTransform;
      canvas.style.transform = nextTransform;
    }
  } else if (lastCanvasTransform !== "none") {
    lastCanvasTransform = "none";
    canvas.style.transform = "none";
  }

  choreography.apply(progress1);

  const inJourney = smoothY < layout.journey.top + layout.journey.height - layout.viewportH;
  if (audio) audio.updateCues(frameIndex1 + 1);
  choreography.applyChapter(progress1, inJourney, chapters.renderChapter);

  // --- Section 2: Scroll-Driven Portrait Rotation Sequence (All 240 Frames) ---
  const progress2 = portraitEl ? journeyProgress(smoothY, portraitEl, layout.portrait) : 0;
  if (audio) audio.updateSection2Audio(progress2, progress1);

  if (progress2 >= 0 && progress2 <= 1 && Math.abs(progress2 - lastProgress2) > 0.0002) {
    lastProgress2 = progress2;

    if (pSequence && pRenderer) {
      const lockIdx = Math.min(pSequence.frameCount - 1, Math.max(0, PORTRAIT_SEQUENCE.lockFrame ?? 150));
      const frameIndex2 = reduced
        ? lockIdx
        : portraitFrameForProgress(progress2, pSequence.frameCount);

      if (Math.abs(frameIndex2 - lastPortraitPriorityFrame) >= 3) {
        lastPortraitPriorityFrame = frameIndex2;
        pSequence.prioritizeAround(frameIndex2);
      }

      pRenderer.draw(frameIndex2, progress2);

      // 3-stage cinematic reveal:
      //   1. 0.00..revealStart ("WHO'S THERE? / LETS SEE!!"): hidden over pure dark studio bg
      //   2. revealStart..lockProgress: emerges blurred (28px -> 0px) while rotating 180deg with subtle tilt
      //   3. lockProgress..1.00 ("SURAJ PAL"): fully visible, razor-sharp (blur 0px), straight (0deg)
      if (portraitCanvas) {
        const startAt = Math.min(0.4, Math.max(0, PORTRAIT_SEQUENCE.revealStart ?? 0.24));
        const lockAt = Math.min(0.99, Math.max(startAt + 0.1, PORTRAIT_SEQUENCE.lockProgress ?? 0.85));
        const revealSpan = 0.14;
        const nextOpacity = progress2 <= startAt ? 0 : clamp01((progress2 - startAt) / revealSpan);
        const opacityRounded = Number(nextOpacity.toFixed(3));
        if (Math.abs(opacityRounded - lastPortraitOpacity) >= 0.005 || (opacityRounded === 0 && lastPortraitOpacity !== 0) || (opacityRounded === 1 && lastPortraitOpacity !== 1)) {
          lastPortraitOpacity = opacityRounded;
          portraitCanvas.style.opacity = String(opacityRounded);
        }

        if (reduced) {
          if (lastPortraitTransform !== "none") {
            lastPortraitTransform = "none";
            portraitCanvas.style.transform = "none";
          }
          if (lastPortraitBlur !== 0) {
            lastPortraitBlur = 0;
            portraitCanvas.style.filter = "none";
          }
        } else {
          const turnT = progress2 <= startAt ? 0 : clamp01((progress2 - startAt) / (lockAt - startAt));
          const blurT = Math.pow(1 - turnT, 1.35);
          const blurPx = progress2 >= lockAt ? 0 : Number((blurT * 28).toFixed(1));
          if (Math.abs(blurPx - lastPortraitBlur) >= 0.1 || (blurPx === 0 && lastPortraitBlur !== 0)) {
            lastPortraitBlur = blurPx;
            portraitCanvas.style.filter = blurPx <= 0.15 ? "none" : `blur(${blurPx}px)`;
          }

          const tiltWave = Math.sin(turnT * Math.PI);
          const tiltDeg = tiltWave * -3.2;
          const zoom = 1.04 + Math.abs(tiltWave) * 0.085;
          const nextPTransform = `translate3d(0, 0, 0) rotate(${tiltDeg.toFixed(2)}deg) scale(${zoom.toFixed(4)})`;
          if (nextPTransform !== lastPortraitTransform) {
            lastPortraitTransform = nextPTransform;
            portraitCanvas.style.transform = nextPTransform;
          }
        }
      }
    }

    if (portraitTitles) {
      let titleOpacity = 0;
      let titleY = 30;
      if (progress2 < 0.05) {
        const p = progress2 / 0.05;
        titleOpacity = p;
        titleY = 30 - 30 * p;
      } else if (progress2 < 0.15) {
        titleOpacity = 1;
        titleY = 0;
      } else if (progress2 < 0.25) {
        const p = (progress2 - 0.15) / 0.1;
        titleOpacity = 1 - p;
        titleY = -30 * p;
      }

      if (reduced) {
        const op = progress2 < 0.25 ? 1 : 0;
        if (op !== lastTitleOpacity) {
          lastTitleOpacity = op;
          portraitTitles.style.opacity = String(op);
          portraitTitles.style.transform = "none";
        }
      } else if (
        Math.abs(titleOpacity - lastTitleOpacity) > 0.005 ||
        Math.abs(titleY - lastTitleY) > 0.1
      ) {
        lastTitleOpacity = titleOpacity;
        lastTitleY = titleY;
        portraitTitles.style.opacity = titleOpacity.toFixed(3);
        portraitTitles.style.transform = `translate3d(0, ${titleY.toFixed(1)}px, 0)`;
      }
    }

    // Chapters 1 to 6 animations (distributed from 0.3 to 0.95)
    for (let i = 0; i < portraitChapters.length; i += 1) {
      const chap = portraitChapters[i];
      const state = chapterStates[i];
      const start = 0.3 + i * 0.11;
      const end = start + 0.05;
      const fadeOutStart = end + 0.06;
      const fadeOutEnd = fadeOutStart + 0.03;

      let opacity = 0;
      let y = 20;

      if (progress2 >= start && progress2 <= end) {
        const p = (progress2 - start) / (end - start);
        opacity = p;
        y = 20 - 20 * p;
      } else if (progress2 > end && progress2 <= fadeOutStart) {
        opacity = 1;
        y = 0;
      } else if (progress2 > fadeOutStart && progress2 <= fadeOutEnd) {
        const p = (progress2 - fadeOutStart) / (fadeOutEnd - fadeOutStart);
        opacity = 1 - p;
        y = -20 * p;
      }

      if (i === 5 && progress2 > fadeOutStart) {
        opacity = 1;
        y = 0;
      }

      if (reduced) {
        const op = progress2 >= start && (i === 5 || progress2 <= fadeOutStart) ? 1 : 0;
        if (op !== state.opacity) {
          state.opacity = op;
          chap.style.opacity = String(op);
          chap.style.transform = "none";
        }
      } else if (Math.abs(opacity - state.opacity) > 0.005 || Math.abs(y - state.y) > 0.1) {
        state.opacity = opacity;
        state.y = y;
        chap.style.opacity = opacity.toFixed(3);
        chap.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
    }

    if (progress2 > 0.15 && !hasPlayedTurnStart && audio) {
      hasPlayedTurnStart = true;
      audio.blip("hover");
    } else if (progress2 < 0.1) {
      hasPlayedTurnStart = false;
    }
  }

  if (!indicatorHidden && indicator) {
    const showIndicator = progress1 < 0.015 && smoothY < 40;
    if (!showIndicator) {
      indicator.classList.add("is-hidden");
      indicatorHidden = true;
    }
  }

  if (debug) debug.update({ progress: progress1, frame: frameIndex1, loaded: sequence.loadedCount });
});

// Pause smooth wheel scrolling until the user passes the loading gate
if (typeof camera.setLocked === "function") {
  camera.setLocked(true);
  document.addEventListener("gate:enter", () => {
    camera.setLocked(false);
    resizeNow();
    requestAnimationFrame(resizeNow);
  }, { once: true });
}

function waitFontsAndDocument() {
  const docLoad =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  const fontsLoad =
    document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 3500))])
      : Promise.resolve();
  return Promise.all([docLoad, fontsLoad]);
}

// Full internal preload: wait for all 240 house frames, all 240 rotation frames, fonts, document, and audio
let extraReady = 0;
const portraitUnits = pSequence ? pSequence.frameCount : 0;
const EXTRA_TOTAL = 2; // doc/fonts + s2 audio metadata
const TOTAL_LOAD_UNITS = sequence.frameCount + portraitUnits + EXTRA_TOTAL;

function updateOverallProgress() {
  const pSettled = pSequence ? pSequence.settledCount : 0;
  const done = sequence.settledCount + pSettled + extraReady;
  loader.setProgress(done, TOTAL_LOAD_UNITS);
}

sequence.onProgress(updateOverallProgress);
if (pSequence) pSequence.onProgress(updateOverallProgress);
updateOverallProgress();

const docAndFontsReady = waitFontsAndDocument().then(() => {
  extraReady += 1;
  updateOverallProgress();
});

const audioReady = new Promise((resolve) => {
  const probe = new Audio("assets/audio/section2enter_final.mp3");
  probe.preload = "auto";
  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    extraReady += 1;
    updateOverallProgress();
    resolve();
  };
  probe.addEventListener("canplaythrough", done, { once: true });
  probe.addEventListener("loadeddata", done, { once: true });
  probe.addEventListener("error", done, { once: true });
  try {
    if (typeof probe.load === "function") probe.load();
  } catch {}
  setTimeout(done, 3000);
});

const framesReady = sequence.start().then(() => {
  renderer.draw(0, 0, true);
  if (poster) poster.classList.add("is-dimmed");
  const houseBg = sequence.loadBackground();
  const portraitBg = pSequence
    ? pSequence.start().then(() => {
        if (pRenderer) {
          const lockIdx = Math.min(pSequence.frameCount - 1, Math.max(0, PORTRAIT_SEQUENCE.lockFrame ?? 150));
          const initIdx = reduced ? lockIdx : 0;
          pRenderer.draw(initIdx, 0, true);
        }
        return pSequence.loadBackground();
      })
    : Promise.resolve();
  return Promise.all([houseBg, portraitBg]);
});

Promise.all([framesReady, docAndFontsReady, audioReady]).then(() => {
  extraReady = EXTRA_TOTAL;
  loader.setProgress(TOTAL_LOAD_UNITS, TOTAL_LOAD_UNITS);
  document.body.classList.add("is-ready");
  loader.dismiss();
});

createReveal();
