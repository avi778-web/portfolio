/**
 * Full-site preloader gate: keeps the Uiverse 3D falling-cubes loader
 * visible and locks background scroll until every internal asset (all 240
 * house frames, portrait photos, fonts, document, and audio) has finished
 * loading, then presents the sound gate.
 */

export function createLoader() {
  const root = document.getElementById("loader");
  if (!root) {
    return {
      setProgress() {},
      dismiss() {},
      get dismissed() { return true; },
    };
  }

  document.documentElement.classList.add("is-loading");

  const progressEl = document.getElementById("loader-progress");
  const gateEl = document.getElementById("loader-gate");

  let dismissed = false;
  let gateShown = false;

  function setProgress() {
    /* Progress tracked internally until dismiss() fires on 100% completion */
  }

  function dismiss() {
    showGate();
  }

  function showGate() {
    if (dismissed || gateShown) return;
    gateShown = true;
    if (progressEl) progressEl.hidden = true;
    if (gateEl) gateEl.hidden = false;

    const enterBtn = document.getElementById("gate-enter");
    const muteBtn = document.getElementById("gate-mute");
    if (enterBtn) enterBtn.addEventListener("click", () => enter(true), { once: true });
    if (muteBtn) muteBtn.addEventListener("click", () => enter(false), { once: true });
  }

  function enter(withSound) {
    if (dismissed) return;
    dismissed = true;
    document.documentElement.classList.remove("is-loading");
    window.scrollTo(0, 0);
    root.classList.add("is-done");
    root.setAttribute("aria-hidden", "true");
    setTimeout(() => root.remove(), 620);

    document.dispatchEvent(new CustomEvent("gate:enter", { detail: { withSound } }));
  }

  return { setProgress, dismiss, get dismissed() { return dismissed; } };
}
