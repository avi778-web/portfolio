/* Bundled from js/ modules so index.html works on both HTTP and file:// */
(function() {
  const __mods = {
  "config.js": function(__req, exports) {
    /**
     * Central configuration for the cinematic experience.
     * All timing, sequence and cue constants live here. Nothing animation
     * related should hard-code values that belong in this file.
     */
    
    const SEQUENCE = {
      path: "assets/sequences/house/",
      frameCount: 240,
      extension: "jpg",
      padding: 4,
      prefix: "frame-"
    };
    
    const PORTRAIT_SEQUENCE = {
      path: "assets/sequences/section2/",
      frameCount: 240,
      extension: "jpg",
      padding: 4,
      prefix: "frame-",
      /** Section 2 scroll progress where the portrait begins emerging blurred after "WHO'S THERE?". */
      revealStart: 0.24,
      /** First fully front-facing frame index (0-based) aligned with Chapter 06 "SURAJ PAL". */
      lockFrame: 150,
      /** Section 2 scroll progress where the turnaround clears to 0px blur and locks straight-on. */
      lockProgress: 0.85,
      usePhotoRotation: false,
    };
    
    /** Scroll length of the cinematic journey, in viewport heights. */
    const JOURNEY = {
      scrollVh: 1050,
      mobileScrollVh: 700,
      portraitScrollVh: 860,
      mobilePortraitScrollVh: 640,
      /** Poster frame shown before loading completes and under reduced motion. */
      posterFrame: 1,
      /** Frames considered "usable" before the loader dismisses itself. */
      bootstrapFrames: 14,
      /** Parallel image requests during the background phase. */
      backgroundConcurrency: 4,
    };
    
    /** Device pixel ratio cap for the canvas renderer. */
    const MAX_DPR = 1.75;
    /** Cap for the canvas backing-store width, keeps 4K screens sharp and fast. */
    const MAX_CANVAS_WIDTH = 1920;
    
    /**
     * Narrative beats over journey progress (0..1).
     * Each beat fades in around `start` and out around `end`
     * with `fade` controlling the ramp width.
     */
    const BEATS = [
      { id: "intro", start: 0.0, end: 0.25, fade: 0.05 },
      { id: "dive", start: 0.35, end: 0.55, fade: 0.05 },
      { id: "ready", start: 0.65, end: 0.75, fade: 0.05 },
    ];
    
    /** Film-chapter labels shown top-right while inside the journey. */
    const CHAPTERS = [
      { id: "arrival", label: "01 / ARRIVAL", until: 0.3 },
      { id: "threshold", label: "02 / THRESHOLD", until: 0.6 },
      { id: "interior", label: "03 / INTERIOR", until: 0.85 },
      { id: "digital", label: "04 / DIGITAL", until: 1 },
    ];
    
    /**
     * Audio cue thresholds on specific frames.
     * Plays forwards when crossing forward, and reversed when crossing backwards.
     */
    const AUDIO_CUES = {
      exteriorMove: { frame: 36, file: "street-wind-sweep.wav", volume: 0.5 },
      doorOpen: { frame: 105, file: "heavy-studio-door.wav", volume: 0.7 },
      interiorEntry: { frame: 144, file: "room-reverb-swell.wav", volume: 0.5 },
      workstationReveal: { frame: 201, file: "digital-power-up-chime.wav", volume: 0.5 },
      transition: { frame: 238, file: "deep-bass-impact.wav", volume: 0.6 },
    };
    
    const AUDIO = {
      ambient: null,
      ambientVolume: 0.7,
      folder: "assets/audio/",
      hysteresis: 0.025,
    };
    
    const SMOOTH_SCROLL = {
      /** Lenis / camera lerp factor per 60fps frame. Balanced for silky yet responsive feel. */
      ease: 0.095,
      /** Wheel multiplier for desktop mouse wheels. */
      wheelMultiplier: 0.95,
      /** Touch inertia catch-up factor per 60fps frame. */
      touchEase: 0.28,
      /** Below this delta (px) the value snaps, ends the drift. */
      epsilon: 0.1,
    };
    
    exports.SEQUENCE = SEQUENCE;
    exports.PORTRAIT_SEQUENCE = PORTRAIT_SEQUENCE;
    exports.JOURNEY = JOURNEY;
    exports.MAX_DPR = MAX_DPR;
    exports.MAX_CANVAS_WIDTH = MAX_CANVAS_WIDTH;
    exports.BEATS = BEATS;
    exports.CHAPTERS = CHAPTERS;
    exports.AUDIO_CUES = AUDIO_CUES;
    exports.AUDIO = AUDIO;
    exports.SMOOTH_SCROLL = SMOOTH_SCROLL;
      },
  "data/portfolio.js": function(__req, exports) {
    /**
     * All portfolio copy lives here. Edit text freely; the animation code
     * reads from this file and never hard-codes content.
     */
    
    const portfolio = {
      name: "Suraj Pal",
      role: "Technology Creator & Builder",
    
      intro: {
        kicker: "THE DIGITAL HOME OF",
        statement: "I build software, AI systems, and hardware experiences.",
      },
    
      /** Narrative beats rendered over the journey. Order matches BEATS ids in config.js. */
      beats: {
        intro: {
          label: "",
          title: "I'M SURAJ PAL",
          meta: [],
        },
        dive: {
          label: "",
          title: "LET'S DIVE INSIDE MY WORLD",
          meta: [],
        },
        ready: {
          label: "",
          title: "ARE YOU READY ?? LET'S GO!!",
          meta: [],
        },
      },
    
      section2: {
        statement: {
          heading: "You made it inside.",
          body: "This is where the work lives: a running log of software, experiments with machine learning, and devices built by hand. Everything below was designed, broken, and fixed at the desk you just walked past.",
        },
        about: {
          heading: "About",
          lines: [
            { word: "Build", text: "Small tools, full applications, and the occasional device with wires coming out of it." },
            { word: "Learn", text: "Papers, datasheets, source code. Whatever explains how the thing actually works." },
            { word: "Experiment", text: "Every project starts as a question that a quick prototype tries to answer." },
            { word: "Ship", text: "Projects count when other people can use them. Finished beats perfect." },
          ],
        },
      },
    
      projects: [
        {
          name: "NexoPOS",
          description: "Cloud & local Point of Sale (POS) system with real-time sales visibility, purchase-to-sale inventory tracking, staff activity logs, and 30+ modular extensions including Restaurant & Café workflows.",
          technologies: ["POS System", "Cloud & Local", "Inventory", "Restaurant & Café"],
          status: "Live",
          year: "2026",
          role: "Product & operations",
          website: "https://my.nexopos.com/en",
        },
        {
          name: "SK Graphics",
          description: "Online printing and custom branding platform for Delhi NCR featuring business print materials, custom packaging, a 4-step proof-approval workflow, UPI/Razorpay checkout, and AI order support.",
          technologies: ["React", "Web App", "AI Support", "E-Commerce"],
          status: "Live",
          year: "2026",
          role: "Design & full-stack",
          url: "https://github.com/avi778-web",
          website: "https://sk-graphics-pfbw.vercel.app/",
        },
        {
          name: "Homely Bite",
          description: "Home-style food ordering web app ('Ghar ke hath ka Swad') with a full interactive menu, live cart and order bar, order history, and customer profile management.",
          technologies: ["React", "Web App", "Cart & Checkout", "UI/UX"],
          status: "Live",
          year: "2026",
          role: "Design & engineering",
          url: "https://github.com/avi778-web",
          website: "https://homely-bite-jueg.vercel.app/",
        },
        {
          name: "PicoGamepad",
          description: "Built an GamePad using Pi Pico W with dual mode Wifi & Bluetooth, I lack of gamepad's so I built my own",
          technologies: ["ESP32", "Electronics", "Pi Pico"],
          status: "Prototype/personal",
          year: "2025",
          role: "Hardware & firmware",
          url: "https://github.com/avi778-web",
        },
        {
          name: "My PortFolio",
          description: "Interactive 3D scroll-driven personal portfolio featuring frame-sequence storytelling, synchronized Web Audio soundscapes, and semantic web architecture.",
          technologies: ["HTML", "TailwindCSS", "JS"],
          status: "Personal",
          year: "2026",
          role: "Design & engineering",
          url: "https://github.com/avi778-web",
        },
      ],
    
      skills: [
        { group: "Programming", items: ["Python", "JavaScript"] },
        { group: "AI / ML", items: ["NumPy", "scikit-learn(learning)", "PyTorch(learning)", "Model deployment(learning)"] },
        { group: "Web", items: ["React", "Node.js", "MongoDB"] },
        { group: "Hardware", items: ["ESP32", "Microcontrollers", "Electronics", "Firmware", "Pi Pico"] },
      ],
    
      achievements: [
        { year: "2026", text: "Shipped Sentinel to a dozen home-lab users; it has been running untouched on my own network since." },
        { year: "2025", text: "Hearth Display survived six months on a single charge, three of them forgotten behind a bookshelf." },
        { year: "2025", text: "Finalist at a regional hackathon with a same-day build that routed delivery routes around flood water." },
        { year: "2024", text: "Taught a weekend workshop on microcontrollers; fifteen beginners left with a blinking board they soldered themselves." },
      ],
    
      goals: [
        "Build an industry-level technology company.",
        "Train and deploy a model that runs entirely on a microcontroller.",
        "Learn LLMs, AI agents, agentic AI, Gen AI, and Neural Networks.",
        "Keep building projects, startups, and turning ideas into reality.",
      ],
    
      contact: {
        heading: "Let's build something.",
        body: "Feel free to reach out. If you have a project that mixes code and circuits, or just want to talk, write to me.",
        links: [
          { label: "Email", value: "avipalofficial@gmail.com", url: "mailto:avipalofficial@gmail.com" },
          { label: "GitHub", value: "avi778-web", url: "https://github.com/avi778-web" },
          { label: "LinkedIn", value: "Avi Pal", url: "https://www.linkedin.com/in/avi-pal/" },
          { label: "Instagram", value: "hey.avipal", url: "https://www.instagram.com/hey.avipal/" },
        ],
      },
    };
    
    exports.portfolio = portfolio;
      },
  "core/scroll.js": function(__req, exports) {
    /**
     * Smooth scrolling and the shared render loop.
     *
     * Uses Lenis on desktop fine-pointer devices with responsive damping, and
     * delta-time-normalized native scroll tracking on touch devices so phones,
     * tablets, and laptops all scroll seamlessly. Also exposes resize() to keep
     * Lenis bounds synced after orientation changes or window resizing.
     */
    
    const { SMOOTH_SCROLL } = __req("config.js");
    function prefersReducedMotion() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    
    function createCamera() {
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
    function journeyProgress(smoothY, journeyEl, metrics) {
      const top = metrics ? metrics.top : journeyEl.offsetTop;
      const height = metrics ? metrics.height : journeyEl.offsetHeight;
      const viewH = metrics ? metrics.viewH : window.innerHeight;
      const total = height - viewH;
      if (total <= 0) return smoothY > top ? 1 : 0;
      return Math.min(1, Math.max(0, (smoothY - top) / total));
    }
    
    exports.prefersReducedMotion = prefersReducedMotion;
    exports.createCamera = createCamera;
    exports.journeyProgress = journeyProgress;
      },
  "core/sequence.js": function(__req, exports) {
    /**
     * Frame sequence loader and canvas renderer.
     *
     * Pre-decodes every JPEG off the main thread before inserting it into the
     * frame cache so scrubbing never hitches. NEVER writes inline px width/height
     * onto the canvas element — CSS owns 100% display sizing so resizing, rotating,
     * or switching devices can never trap the canvas at a half-screen size.
     */
    
    const { SEQUENCE, JOURNEY, MAX_DPR, MAX_CANVAS_WIDTH } = __req("config.js");
    function frameSrc(index, config = SEQUENCE) {
      const n = String(index + 1).padStart(config.padding, "0");
      const prefix = config.prefix || "frame-";
      return `${config.path}${prefix}${n}.${config.extension}`;
    }
    
    function createSequence(config = SEQUENCE) {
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
    
    function createRenderer(canvas, sequence, options = {}) {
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
    
    exports.frameSrc = frameSrc;
    exports.createSequence = createSequence;
    exports.createRenderer = createRenderer;
      },
  "core/choreo.js": function(__req, exports) {
    /**
     * Scroll choreography: maps journey progress to typography and effects.
     *
     * Strictly animates GPU-composited properties (transform and opacity) —
     * never blur filters or letter-spacing — so scrolling stays locked to
     * 60–120fps across desktop and mobile.
     */
    
    const { BEATS, CHAPTERS } = __req("config.js");
    function beatAlpha(progress, beat) {
      const { start, end, fade } = beat;
      if (progress < start - fade || progress > end + fade) return 0;
      if (progress < start) return 1 - (start - progress) / fade;
      if (progress > end) return 1 - (progress - end) / fade;
      return 1;
    }
    
    const smoothstep = (t) => t * t * (3 - 2 * t);
    
    function createChoreography({ beatEls, blackEdge }) {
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
    
    exports.createChoreography = createChoreography;
      },
  "core/audio.js": function(__req, exports) {
    /**
     * Audio architecture.
     *
     * Event-based only: cues fire when journey progress crosses their
     * threshold upward, one-shot, re-armed after the visitor retreats past
     * the threshold minus hysteresis. Missing files disable their own cue
     * silently. Nothing audible happens before the visitor enables sound.
     */
    
    const { AUDIO, AUDIO_CUES } = __req("config.js");
    function createAudio() {
      let ctx = null;
      let master = null;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          ctx = new AudioCtx();
          master = ctx.createGain();
          master.gain.value = 1;
          master.connect(ctx.destination);
        }
      } catch {
        ctx = null;
        master = null;
      }
    
      if (!ctx || !master) {
        return {
          enable: async () => false,
          disable: () => {},
          updateCues: () => {},
          blip: () => {},
          primeUiSounds: async () => {},
          updateSection2Audio: () => {},
          get enabled() { return false; },
        };
      }
    
      const buffers = new Map();
    
      let ambient = null;
      let ambientGain = null;
      let enabled = false;
    
      // Section 2: continuous background song (<audio> element)
      const s2Audio = new Audio("assets/audio/section2enter_final.mp3");
      s2Audio.preload = "metadata";
      s2Audio.loop = true;
      s2Audio.volume = 0;
      let s2Active = false;
      let lastS2Progress = 0;
      let lastS1Progress = 0;
    
      const reversedBuffers = new Map();
      let lastFrame = 1;
    
      async function loadCue(id, spec) {
        try {
          const res = await fetch(AUDIO.folder + spec.file);
          if (!res.ok) throw new Error(res.status);
          const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
          buffers.set(id, buffer);
    
          const reversed = ctx.createBuffer(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
          for (let i = 0; i < buffer.numberOfChannels; i++) {
            const dest = reversed.getChannelData(i);
            dest.set(buffer.getChannelData(i));
            dest.reverse();
          }
          reversedBuffers.set(id, reversed);
        } catch {
          console.warn(`[audio] cue "${id}" unavailable (${spec.file})`);
        }
      }
    
      function playBuffer(buffer, volume) {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        const gain = ctx.createGain();
        gain.gain.value = volume;
        source.connect(gain).connect(master);
        source.start();
        return source;
      }
    
      let startSoundPlayed = false;
      let cuesLoaded = false;
    
      async function enable() {
        if (enabled && !s2Audio.paused) return true;
        enabled = true;
        try {
          await ctx.resume();
        } catch {}
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(1, ctx.currentTime);
    
        // Start the continuous background song; detect whether browser autoplay allowed it
        s2Active = true;
        s2Audio.loop = true;
        if (s2Audio.volume < 0.05) s2Audio.volume = 0.55;
        let songStarted = false;
        try {
          await s2Audio.play();
          songStarted = !s2Audio.paused;
        } catch {
          songStarted = false;
        }
    
        if (!songStarted) {
          // Autoplay was blocked prior to user gesture; stay disabled until first interaction
          enabled = false;
          s2Active = false;
          return false;
        }
    
        if (!startSoundPlayed) {
          startSoundPlayed = true;
          try {
            const res = await fetch(`${AUDIO.folder}starting.wav`);
            if (res.ok) {
              const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
              playBuffer(buffer, 0.8);
            }
          } catch {
            // Fallback for file:// where fetch is blocked by browser CORS
            try {
              const startEl = new Audio(`${AUDIO.folder}starting.wav`);
              startEl.volume = 0.8;
              startEl.play().catch(() => {});
            } catch {}
          }
        }
    
        if (!cuesLoaded) {
          cuesLoaded = true;
          await Promise.all(Object.entries(AUDIO_CUES).map(([id, spec]) => loadCue(id, spec)));
        }
    
        // Load Section 1 Ambient only when configured
        if (!ambient && AUDIO.ambient) {
          try {
            const res = await fetch(AUDIO.ambient);
            if (res.ok) {
              const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.loop = true;
              if (buffer.duration > 0.5) {
                source.loopEnd = buffer.duration - 0.5;
              }
              ambientGain = ctx.createGain();
              ambientGain.gain.value = AUDIO.ambientVolume * 0.4;
              source.connect(ambientGain).connect(master);
              source.start();
              ambient = source;
            }
          } catch {
            ambient = null;
          }
        }
    
        updateSection2Audio(lastS2Progress, lastS1Progress);
    
        return true;
      }
    
      function disable() {
        enabled = false;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        if (ambient) {
          try { ambient.stop(ctx.currentTime + 0.3); } catch {}
          ambient = null;
        }
        s2Audio.pause();
        s2Audio.volume = 0;
        s2Active = false;
      }
    
      function updateCues(frame) {
        if (!enabled) return;
        for (const [id, spec] of Object.entries(AUDIO_CUES)) {
          const target = spec.frame;
          if (lastFrame < target && frame >= target) {
            const buffer = buffers.get(id);
            if (buffer) playBuffer(buffer, spec.volume);
          } else if (lastFrame > target && frame <= target) {
            const buffer = reversedBuffers.get(id);
            if (buffer) playBuffer(buffer, spec.volume);
          }
        }
        lastFrame = frame;
      }
    
      function blip(kind) {
        if (!enabled || !buffers.has(kind)) return;
        playBuffer(buffers.get(kind), 0.25);
      }
    
      async function primeUiSounds() {
        if (!enabled) return;
        await Promise.all(
          ["hover", "click"].map(async (id) => {
            try {
              const res = await fetch(`${AUDIO.folder}${id}.wav`);
              if (!res.ok) throw new Error(res.status);
              buffers.set(id, await ctx.decodeAudioData(await res.arrayBuffer()));
            } catch {
              /* optional */
            }
          }),
        );
      }
    
      let ambientFaded = false;
    
      /**
       * Called when scroll progress updates.
       * Keeps the song playing continuously across all sections once sound is enabled,
       * ramping volume from 0.55 in section 1 to 0.8 from section 2 onward.
       */
      function updateSection2Audio(progress, progress1) {
        lastS2Progress = progress;
        lastS1Progress = progress1;
        if (!enabled) return;
    
        if (!s2Active) {
          s2Active = true;
          s2Audio.loop = true;
          s2Audio.volume = 0.55;
          s2Audio.play().catch(() => {});
        }
    
        const inSection2OrBeyond = progress > 0 || progress1 > 0.987;
        if (inSection2OrBeyond && ambientGain && !ambientFaded) {
          ambientFaded = true;
          ambientGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
        }
    
        const targetVolume = inSection2OrBeyond ? 0.8 : 0.55;
        if (s2Audio.volume < targetVolume - 0.001) {
          s2Audio.volume = Math.min(s2Audio.volume + 0.02, targetVolume);
        }
      }
    
      return {
        enable,
        disable,
        updateCues,
        blip,
        primeUiSounds,
        updateSection2Audio,
        get enabled() {
          return enabled;
        },
      };
    }
    
    exports.createAudio = createAudio;
      },
  "ui/loader.js": function(__req, exports) {
    /**
     * Full-site preloader gate: keeps the Uiverse 3D falling-cubes loader
     * visible and locks background scroll until every internal asset (all 240
     * house frames, portrait photos, fonts, document, and audio) has finished
     * loading, then presents the sound gate.
     */
    
    function createLoader() {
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
    
    exports.createLoader = createLoader;
      },
  "ui/chapters.js": function(__req, exports) {
    /**
     * Chapter system: the fixed name mark top-left, the film-chapter label
     * top-right that turns into an INDEX button once the visitor leaves the
     * journey, and the minimal anchor menu behind it. Routes smooth jumps
     * through the camera/Lenis controller so navigation never fights scroll.
     */
    
    const { CHAPTERS } = __req("config.js");
    const { portfolio } = __req("data/portfolio.js");
    function createChapters({ audio, scrollTo }) {
      const label = document.getElementById("chapter-label");
      const toggle = document.getElementById("chapter-toggle");
      const menu = document.getElementById("index-menu");
      const mark = document.getElementById("mark");
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
      mark.textContent = portfolio.name.toUpperCase();
    
      function renderChapter(id, progress, inJourney) {
        if (inJourney) {
          const chapter = CHAPTERS.find((c) => c.id === id);
          label.textContent = chapter ? chapter.label : "";
          label.hidden = false;
          toggle.hidden = true;
          toggle.setAttribute("aria-expanded", "false");
        } else {
          label.hidden = true;
          toggle.hidden = false;
        }
      }
    
      function setMenu(open) {
        menu.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "CLOSE" : "INDEX";
      }
    
      function jumpTo(target) {
        if (typeof scrollTo === "function") {
          scrollTo(target);
          return;
        }
        if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: prefersReduced ? "auto" : "smooth" });
        } else if (target) {
          target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
        }
      }
    
      toggle.addEventListener("click", () => {
        audio.blip("click");
        setMenu(!menu.classList.contains("is-open"));
      });
    
      menu.addEventListener("click", (event) => {
        const link = event.target.closest("a");
        if (link) {
          event.preventDefault();
          const targetId = link.getAttribute("href").replace("#", "");
          const target = document.getElementById(targetId);
          setMenu(false);
          if (target) jumpTo(target);
        }
      });
    
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
      });
    
      mark.addEventListener("click", () => {
        setMenu(false);
        jumpTo(0);
      });
    
      return { renderChapter };
    }
    
    exports.createChapters = createChapters;
      },
  "ui/cursor.js": function(__req, exports) {
    const INTERACTIVE = "a, button, [data-cursor]";
    
    function createCursor() {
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
    
    exports.createCursor = createCursor;
      },
  "ui/debug.js": function(__req, exports) {
    /**
     * Development-only cinematic debug overlay (?debug=1).
     * Shows scroll progress, current frame, loading status and FPS.
     * Never rendered in production builds.
     */
    
    const { SEQUENCE } = __req("config.js");
    function createDebug() {
      if (!new URLSearchParams(location.search).has("debug")) return null;
    
      const root = document.createElement("aside");
      root.className = "debug";
      root.setAttribute("aria-hidden", "true");
      document.body.append(root);
    
      let frames = 0;
      let fps = 0;
      let last = performance.now();
    
      function tick(now) {
        frames += 1;
        if (now - last >= 1000) {
          fps = frames;
          frames = 0;
          last = now;
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    
      return {
        update({ progress, frame, loaded }) {
          root.textContent =
            `progress ${(progress * 100).toFixed(1)}%` +
            ` | frame ${frame + 1}/${SEQUENCE.frameCount}` +
            ` | loaded ${loaded}/${SEQUENCE.frameCount}` +
            ` | ${fps} fps`;
        },
      };
    }
    
    exports.createDebug = createDebug;
      },
  "ui/sound.js": function(__req, exports) {
    /**
     * Sound control: a quiet mono toggle, top-right. Initializes audio on
     * gate entry ("ENTER WITH SOUND") and supports toggling on/off cleanly.
     */
    
    function createSoundControl({ audio }) {
      const button = document.getElementById("sound-toggle");
      let on = false;
    
      function paint() {
        button.textContent = on ? "SOUND ON" : "SOUND OFF";
        button.setAttribute("aria-pressed", String(on));
      }
    
      let uiPrimed = false;
      async function initAudio() {
        try {
          const started = await audio.enable();
          if (started && !uiPrimed) {
            uiPrimed = true;
            await audio.primeUiSounds();
          }
          on = Boolean(started);
          paint();
        } catch (e) {
          console.error(e);
          on = false;
          paint();
        }
      }
    
      document.addEventListener("gate:enter", async (e) => {
        if (e.detail.withSound) {
          on = true;
          paint();
          await initAudio();
        } else {
          on = false;
          paint();
        }
      }, { once: true });
    
      button.addEventListener("click", async (e) => {
        e.stopPropagation(); // prevent global handler
    
        if (on) {
          audio.disable();
          on = false;
          paint();
        } else {
          button.textContent = "SOUND...";
          on = true;
          await initAudio();
        }
      });
    
      paint();
      return { blip: (kind) => audio.blip(kind) };
    }
    
    /** Wires hover and click blips to interactive elements once sound is enabled. */
    function attachHoverBlips(audio) {
      const canHover = window.matchMedia("(hover: hover)").matches;
      
      if (canHover) {
        document.addEventListener("pointerover", (event) => {
          if (event.target.closest("a, button")) audio.blip("hover");
        }, { passive: true });
      }
      
      document.addEventListener("click", () => {
        audio.blip("click");
      }, { passive: true });
    }
    
    exports.createSoundControl = createSoundControl;
    exports.attachHoverBlips = attachHoverBlips;
      },
  "ui/content.js": function(__req, exports) {
    /**
     * Section 2 renderer. Builds the digital-world content from the data
     * file into semantic HTML, so the copy stays editable in one place and
     * the DOM stays crawlable.
     */
    
    const { portfolio } = __req("data/portfolio.js");
    function el(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    }
    
    function stagger(node, index) {
      node.classList.add("reveal");
      node.style.setProperty("--d", `${(index % 6) * 70}ms`);
      return node;
    }
    
    function renderWork(root) {
      const section = el("section", "panel", "");
      section.id = "work";
      const head = el("header", "panel-head");
      head.append(el("h2", "panel-title reveal", "Selected Work"));
      section.append(head);
    
      const list = el("ol", "work-list");
      for (const [index, project] of portfolio.projects.entries()) {
        const row = stagger(el("li", "work-row"), index);
        row.id = `work-${index + 1}`;
    
        const link = el("div", "work-link");
    
        const top = el("div", "work-top");
        top.append(el("span", "work-name", project.name));
        top.append(el("span", "work-year", project.year));
        const desc = el("p", "work-desc", project.description);
        const meta = el("div", "work-meta");
        meta.append(el("span", "work-tech", project.technologies.join(", ")));
        meta.append(el("span", "work-status", `${project.role}, ${project.status.toLowerCase()}`));
        
        if (project.website) {
          const siteLink = el("a", "work-action", "Live Site");
          siteLink.href = project.website;
          siteLink.target = "_blank";
          siteLink.rel = "noopener";
          siteLink.dataset.cursor = "VIEW";
          meta.append(siteLink);
        }
        if (project.url) {
          const gitLink = el("a", "work-action", "GitHub");
          gitLink.href = project.url;
          gitLink.target = "_blank";
          gitLink.rel = "noopener";
          gitLink.dataset.cursor = "VIEW";
          meta.append(gitLink);
        }
        link.append(top, desc, meta);
        row.append(link);
        list.append(row);
      }
      section.append(list);
      root.append(section);
    }
    
    function renderCapabilities(root) {
      const section = el("section", "panel", "");
      section.id = "capabilities";
      const head = el("header", "panel-head");
      head.append(el("h2", "panel-title", "Capabilities"));
      section.append(head);
    
      const grid = el("div", "cap-grid");
      for (const [index, group] of portfolio.skills.entries()) {
        const cell = stagger(el("div", "cap-cell"), index);
        cell.append(el("h3", "cap-group", group.group));
        const items = el("ul", "cap-items");
        for (const item of group.items) items.append(el("li", "", item));
        cell.append(items);
        grid.append(cell);
      }
      section.append(grid);
      root.append(section);
    }
    
    function renderEvidence(root) {
      const section = el("section", "panel", "");
      section.id = "evidence";
      const head = el("header", "panel-head");
      head.append(el("h2", "panel-title", "Evidence"));
      section.append(head);
    
      const list = el("ul", "evidence-list");
      for (const [index, item] of portfolio.achievements.entries()) {
        const row = stagger(el("li", "evidence-row"), index);
        row.append(el("span", "evidence-year", item.year));
        row.append(el("p", "evidence-text", item.text));
        list.append(row);
      }
      section.append(list);
      root.append(section);
    }
    
    function renderGoals(root) {
      const section = el("section", "panel", "");
      section.id = "goals";
      const head = el("header", "panel-head");
      head.append(el("h2", "panel-title", "Goals"));
      section.append(head);
    
      const list = el("ol", "goal-list");
      portfolio.goals.forEach((goal, index) => {
        list.append(stagger(el("li", "goal-row", goal), index));
      });
      section.append(list);
      root.append(section);
    }
    
    function renderAbout(root) {
      const section = el("section", "panel", "");
      section.id = "about";
      const head = el("header", "panel-head");
      head.append(el("h2", "panel-title", "About"));
      section.append(head);
    
      const stack = el("div", "about-stack");
      portfolio.section2.about.lines.forEach((line, index) => {
        const row = stagger(el("div", "about-row"), index);
        row.append(el("h3", "about-word", line.word));
        row.append(el("p", "about-text", line.text));
        stack.append(row);
      });
      section.append(stack);
      root.append(section);
    }
    
    function renderContact(root) {
      const section = el("section", "panel panel-contact", "");
      section.id = "contact";
      const inner = el("div", "contact-inner");
      inner.append(el("h2", "contact-heading", portfolio.contact.heading));
      inner.append(el("p", "contact-body", portfolio.contact.body));
    
      const links = el("ul", "contact-links");
      for (const link of portfolio.contact.links) {
        const a = el("a", "contact-link");
        a.href = link.url;
        if (link.url.startsWith("http")) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        a.dataset.cursor = "OPEN";
        a.append(el("span", "contact-label", link.label));
        a.append(el("span", "contact-value", link.value));
        const li = el("li", "", "");
        li.append(a);
        links.append(li);
      }
      inner.append(links);
    
      const foot = el("footer", "contact-foot");
      foot.append(el("span", "", `${portfolio.name}, 2026`));
      inner.append(foot);
      section.append(inner);
      root.append(section);
    }
    
    function renderContent(root) {
      const statement = el("section", "statement", "");
      statement.id = "inside";
      const inner = stagger(el("div", "statement-inner"), 0);
      inner.append(el("p", "statement-kicker", portfolio.section2.statement.heading));
      inner.append(el("h2", "statement-text", portfolio.intro.statement));
      inner.append(el("p", "statement-body", portfolio.section2.statement.body));
      statement.append(inner);
      root.append(statement);
    
      renderWork(root);
      renderCapabilities(root);
      renderEvidence(root);
      renderGoals(root);
      renderAbout(root);
      renderContact(root);
    }
    
    function renderBeats(root) {
      for (const [id, beat] of Object.entries(portfolio.beats)) {
        const beatEl = el("div", "beat", "");
        beatEl.dataset.beat = id;
    
        const inner = el("div", "beat-inner");
        if (beat.label) inner.append(el("p", "beat-label", beat.label));
        inner.append(el("p", "beat-title", beat.title));
        if (beat.meta && beat.meta.length) {
          const meta = el("p", "beat-meta", beat.meta.join("  /  "));
          inner.append(meta);
        }
        beatEl.append(inner);
        root.append(beatEl);
      }
    }
    
    exports.renderContent = renderContent;
    exports.renderBeats = renderBeats;
      },
  "ui/reveal.js": function(__req, exports) {
    /**
     * Scroll reveal: adds .is-visible to .reveal elements as they enter
     * the viewport. One-shot, staggered via the --d delay set in content.js.
     */
    
    function createReveal() {
      const els = Array.from(document.querySelectorAll(".reveal"));
      if (!("IntersectionObserver" in window)) {
        for (const el of els) el.classList.add("is-visible");
        return;
      }
    
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
      );
    
      for (const el of els) observer.observe(el);
    }
    
    exports.createReveal = createReveal;
      },
  "ui/meteors.js": function(__req, exports) {
    function initMeteors(containerId, count = 12) {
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
    exports.initMeteors = initMeteors;
      },
  "main.js": function(__req, exports) {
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
    
    const { JOURNEY, SEQUENCE, PORTRAIT_SEQUENCE } = __req("config.js");
    const { createCamera, journeyProgress, prefersReducedMotion } = __req("core/scroll.js");
    const { createSequence, createRenderer } = __req("core/sequence.js");
    const { createChoreography } = __req("core/choreo.js");
    const { createAudio } = __req("core/audio.js");
    const { createLoader } = __req("ui/loader.js");
    const { createChapters } = __req("ui/chapters.js");
    const { createCursor } = __req("ui/cursor.js");
    const { createDebug } = __req("ui/debug.js");
    const { createSoundControl, attachHoverBlips } = __req("ui/sound.js");
    const { renderContent, renderBeats } = __req("ui/content.js");
    const { createReveal } = __req("ui/reveal.js");
    const { initMeteors } = __req("ui/meteors.js");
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
      },
  };
  const __cache = {};
  function __req(id) {
    if (__cache[id]) return __cache[id];
    const exports = {};
    __cache[id] = exports;
    __mods[id](__req, exports);
    return exports;
  }
  __req("main.js");
})();
