export function initMeteors(containerId, count = 12) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const isCompact = window.innerWidth <= 768;
  const targetCount = isCompact ? Math.min(count, 6) : count;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < targetCount; i += 1) {
    const meteor = document.createElement("span");
    meteor.className = "meteor";
    // Percentage positioning adapts cleanly when switching between phone, tablet, and laptop
    meteor.style.top = `${Math.floor(Math.random() * 80)}%`;
    meteor.style.left = `${Math.floor(Math.random() * 135)}%`;
    meteor.style.animationDelay = `${(Math.random() * 1.8 + 0.2).toFixed(2)}s`;
    meteor.style.animationDuration = `${(Math.random() * 6 + 4).toFixed(2)}s`;
    frag.appendChild(meteor);
  }

  container.appendChild(frag);
}