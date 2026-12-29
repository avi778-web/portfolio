/**
 * Scroll choreography: maps journey progress to typography and effects.
 *
 * Strictly animates GPU-composited properties (transform and opacity) —
 * never blur filters or letter-spacing — so scrolling stays locked to
 * 60–120fps across desktop and mobile.
 */

import { BEATS, CHAPTERS } from "../config.js";

function beatAlpha(progress, beat) {
  const { start, end, fade } = beat;
  if (progress < start - fade || progress > end + fade) return 0;
  if (progress < start) return 1 - (start - progress) / fade;
  if (progress > end) return 1 - (progress - end) / fade;
  return 1;
}

const smoothstep = (t) => t * t * (3 - 2 * t);

export function createChoreography({ beatEls, blackEdge }) {
  const beatStates = BEATS.map((beat) => {
    const el = beatEls.querySelector(`[data-beat="${beat.id}"]`);
    return { beat, el, lastAlpha: -1 };
  });

  let lastChapter = "";
  let lastEdge = -1;

  function apply(progress) {
    for (const state of beatStates) {
      if (!state.el) continue;
      const a = beatAlpha(progress, state.beat);
      if (Math.abs(a - state.lastAlpha) < 0.001) continue;
      state.lastAlpha = a;

      const style = state.el.style;
      if (a <= 0) {
        style.visibility = "hidden";
        style.opacity = "0";
        continue;
      }
      const t = smoothstep(a);
      style.visibility = "visible";
      style.opacity = t.toFixed(3);
      style.transform =
        `perspective(900px) translate3d(0, ${((1 - t) * 18).toFixed(2)}px, ${((1 - t) * -48).toFixed(1)}px)` +
        ` rotateX(${((1 - t) * 3.5).toFixed(2)}deg)`;
    }

    if (blackEdge) {
      const edge = progress < 0.955 ? 0 : Math.min(1, (progress - 0.955) / 0.045);
      if (Math.abs(edge - lastEdge) >= 0.002) {
        lastEdge = edge;
        blackEdge.style.opacity = edge.toFixed(3);
        blackEdge.style.visibility = edge > 0 ? "visible" : "hidden";
      }
    }
  }

  function chapterFor(progress, inJourney) {
    if (!inJourney) return "index";
    const chapter = CHAPTERS.find((c) => progress <= c.until);
    return chapter ? chapter.id : CHAPTERS[CHAPTERS.length - 1].id;
  }

  function applyChapter(progress, inJourney, renderChapter) {
    const id = chapterFor(progress, inJourney);
    if (id === lastChapter) return;
    lastChapter = id;
    renderChapter(id, progress, inJourney);
  }

  return { apply, applyChapter };
}
