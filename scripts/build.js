const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const FILES = ["index.html", "favicon.ico", "robots.txt", "sitemap.xml"];
const DIRS = ["styles", "js", "assets"];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of FILES) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required file: ${file}`);
  }
  fs.copyFileSync(src, path.join(DIST, file));
}

for (const dir of DIRS) {
  const src = path.join(ROOT, dir);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required directory: ${dir}`);
  }
  fs.cpSync(src, path.join(DIST, dir), { recursive: true });
}

// Sanity check critical outputs & frame sequences
const required = [
  "index.html",
  "styles/main.css",
  "js/bundle.js",
  "assets/favicon.svg",
  "assets/favicon.png",
  "assets/fonts/geist-latin.woff2",
  "assets/fonts/geist-mono-latin.woff2",
  "assets/audio/section2enter_final.mp3",
  "assets/MyPhotos/suraj-pal.jpg",
];
for (const rel of required) {
  if (!fs.existsSync(path.join(DIST, rel))) {
    throw new Error(`Build verification failed — missing dist/${rel}`);
  }
}

for (const seq of ["house", "section2"]) {
  for (let i = 1; i <= 240; i += 1) {
    const file = `assets/sequences/${seq}/frame-${String(i).padStart(4, "0")}.jpg`;
    if (!fs.existsSync(path.join(DIST, file))) {
      throw new Error(`Build verification failed — missing dist/${file}`);
    }
  }
}

console.log("Static production build ready in dist/ (480 sequence frames verified).");
