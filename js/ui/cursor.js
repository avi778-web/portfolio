const INTERACTIVE = "a, button, [data-cursor]";

export function createCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return null;

  const root = document.getElementById("cursor");
  if (!root) return null;
  const labelEl = root.querySelector("[data-cursor-label]");

  let x = -100;
  let y = -100;
  let shownX = x;
  let shownY = y;
  let raf = 0;
  let lastTime = 0;

  function wake() {
    if (!raf) {
      lastTime = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 16.667, 3);
    lastTime = now;

    const factor = 1 - Math.pow(1 - 0.28, dt);
    const dx = x - shownX;
    const dy = y - shownY;

    if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
      shownX = x;
      shownY = y;
      root.style.transform = `translate3d(${shownX.toFixed(1)}px, ${shownY.toFixed(1)}px, 0)`;
      raf = 0; // Sleep when idle
      return;
    }

    shownX += dx * factor;
    shownY += dy * factor;
    root.style.transform = `translate3d(${shownX.toFixed(1)}px, ${shownY.toFixed(1)}px, 0)`;
    raf = requestAnimationFrame(tick);
  }

  document.addEventListener(
    "pointermove",
    (event) => {
      x = event.clientX;
      y = event.clientY;
      root.classList.add("is-visible");
      wake();
    },
    { passive: true },
  );

  document.addEventListener("pointerdown", () => root.classList.add("is-down"), { passive: true });
  document.addEventListener("pointerup", () => root.classList.remove("is-down"), { passive: true });

  document.addEventListener(
    "pointerover",
    (event) => {
      const target = event.target.closest(INTERACTIVE);
      if (target) {
        labelEl.textContent = target.dataset.cursor || "";
        root.classList.add("is-active");
      } else {
        root.classList.remove("is-active");
        labelEl.textContent = "";
      }
    },
    { passive: true },
  );

  document.addEventListener("pointerleave", () => root.classList.remove("is-visible"), { passive: true });
  document.addEventListener("pointerenter", () => root.classList.add("is-visible"), { passive: true });

  return {
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      root.remove();
    },
  };
}
