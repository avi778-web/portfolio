/**
 * Fast loading state: shows the dual-circle loader briefly while the first
 * frame readies, then reveals the sound gate so entering with sound
 * unlocks audio immediately.
 */

export function createLoader() {
  const root = document.getElementById("loader");
  let dismissed = false;
  let readyToDismiss = false;
  let gateShown = false;
  const startTime = Date.now();

  function tick() {
    if (dismissed || gateShown) return;
    const elapsed = Date.now() - startTime;

    // Show the loader animation for 1.5s (with a 2.5s max fallback)
    if ((elapsed >= 1500 && readyToDismiss) || elapsed >= 2500) {
      showGate();
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function setProgress() {
    /* Progress tracking kept for main.js compatibility */
  }

  function dismiss() {
    readyToDismiss = true;
  }

  function showGate() {
    if (dismissed || gateShown) return;
    gateShown = true;
    document.getElementById("loader-progress").hidden = true;
    const gate = document.getElementById("loader-gate");
    gate.hidden = false;

    document.getElementById("gate-enter").addEventListener("click", () => enter(true), { once: true });
    document.getElementById("gate-mute").addEventListener("click", () => enter(false), { once: true });
  }

  function enter(withSound) {
    if (dismissed) return;
    dismissed = true;
    root.classList.add("is-done");
    root.setAttribute("aria-hidden", "true");
    setTimeout(() => root.remove(), 500);

    document.dispatchEvent(new CustomEvent("gate:enter", { detail: { withSound } }));
  }

  return { setProgress, dismiss, get dismissed() { return dismissed; } };
}
