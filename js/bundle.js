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
      frameCount: 153,
      extension: "jpg",
      padding: 3,
      prefix: "ezgif-frame-"
    };
    
    /** Scroll length of the cinematic journey, in viewport heights. */
    const JOURNEY = {
      scrollVh: 1050,
      /** Poster frame shown before loading completes and under reduced motion. */
      posterFrame: 1,
      /** Frames considered "usable" before the loader dismisses itself. */
      bootstrapFrames: 14,
      /** Parallel image requests during the background phase. */
      backgroundConcurrency: 4,
    };
    
    /** Device pixel ratio cap for the canvas renderer. */
    const MAX_DPR = 2;
    /** Cap for the canvas backing-store width, keeps 4K screens honest. */
    const MAX_CANVAS_WIDTH = 2560;
    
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
      ambient: "assets/audio/low-frequency-drone.wav",
      ambientVolume: 0.7,
      folder: "assets/audio/",
      hysteresis: 0.025,
    };
    
    const SMOOTH_SCROLL = {
      /** Lerp factor per frame at 60fps. Lower = heavier camera. */
      ease: 0.085,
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
     * Native scroll stays untouched (scrollbar, keyboard, touch all keep
     * working). A lerp on the read side gives the camera its heavy, expensive
     * feel: `smoothY` drifts toward `window.scrollY` every frame and every
     * consumer derives position from `smoothY`, never from raw scroll events.
     */
    
    const { SMOOTH_SCROLL } = __req("config.js");
    
    function prefersReducedMotion() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    
    function createCamera() {
      const listeners = new Set();
      const reduced = prefersReducedMotion();
      let smoothY = window.scrollY;
      let velocity = 0;
    
      // Initialize Lenis when available, with native scroll fallback
      const lenis = typeof window.Lenis === "function"
        ? new window.Lenis({
            lerp: 0.04, // Very smooth, heavy feel
            wheelMultiplier: 0.6, // Scroll slower
            smoothWheel: !reduced,
          })
        : null;
    
      if (lenis) {
        lenis.on('scroll', (e) => {
          smoothY = e.scroll;
          velocity = e.velocity;
        });
      } else {
        window.addEventListener('scroll', () => {
          const nextY = window.scrollY;
          velocity = nextY - smoothY;
          smoothY = nextY;
        }, { passive: true });
      }
    
      function tick(time) {
        if (lenis) lenis.raf(time);
        for (const fn of listeners) fn(smoothY, velocity);
        requestAnimationFrame(tick);
      }
    
      requestAnimationFrame(tick);
    
      return {
        reduced,
        get smoothY() {
          return smoothY;
        },
        get velocity() {
          return velocity;
        },
        onChange(fn) {
          listeners.add(fn);
          return () => listeners.delete(fn);
        },
      };
    }
    
    /** Progress of the pinned journey section, 0..1, from a smoothed Y. */
    function journeyProgress(smoothY, journeyEl) {
      const total = journeyEl.offsetHeight - window.innerHeight;
      if (total <= 0) return smoothY > journeyEl.offsetTop ? 1 : 0;
      return Math.min(1, Math.max(0, (smoothY - journeyEl.offsetTop) / total));
    }
    
    exports.prefersReducedMotion = prefersReducedMotion;
    exports.createCamera = createCamera;
    exports.journeyProgress = journeyProgress;
    
  },
  "core/sequence.js": function(__req, exports) {
    /**
     * Frame sequence loader and canvas renderer.
     *
     * One canvas, one off-DOM image cache. Loading order:
     *   1. poster frame
     *   2. its nearest neighbours (the first seconds of the journey)
     *   3. the rest of the sequence, low priority, small concurrency
     *
     * The renderer redraws only when the visible frame index changes and
     * falls back to the nearest already-loaded frame whenever a requested
     * one is still in flight, so scrubbing never blanks or blocks.
     */
    
    const { SEQUENCE, JOURNEY, MAX_DPR, MAX_CANVAS_WIDTH } = __req("config.js");
    
    function frameSrc(index, config = SEQUENCE) {
      const n = String(index + 1).padStart(config.padding, "0");
      const prefix = config.prefix || "frame-";
      return `${config.path}${prefix}${n}.${config.extension}`;
    }
    
    function createSequence(config = SEQUENCE) {
      const frames = new Array(config.frameCount).fill(null);
      const listeners = new Set();
      let loadedCount = 0;
      let started = false;
    
      function notify() {
        for (const fn of listeners) fn();
      }
    
      function load(index, priorityQueue = false) {
        if (frames[index]) return Promise.resolve(frames[index]);
        return new Promise((resolve) => {
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            frames[index] = img;
            loadedCount += 1;
            notify();
            resolve(img);
          };
          img.onerror = () => {
            console.warn(`[sequence] frame ${index + 1} failed to load from ${config.path}`);
            resolve(null);
          };
          img.src = frameSrc(index, config);
          if (priorityQueue) img.fetchPriority = "high";
        });
      }
    
      function loadRange(from, to, priority = false) {
        const jobs = [];
        for (let i = from; i <= to; i += 1) jobs.push(load(i, priority));
        return Promise.all(jobs);
      }
    
      async function loadBackground() {
        let next = 1;
        const workers = Array.from(
          { length: Math.min(JOURNEY.backgroundConcurrency, Math.max(1, config.frameCount - next)) },
          async () => {
            while (next < config.frameCount) {
              const current = next;
              next += 1;
              await load(current);
            }
          },
        );
        await Promise.all(workers);
      }
    
      function start() {
        if (started) return Promise.resolve();
        started = true;
        return loadRange(0, 0, true);
      }
    
      return {
        start,
        loadBackground,
        get frameCount() { return config.frameCount; },
        get loadedCount() { return loadedCount; },
        get(index) { return frames[index]; },
        nearestLoaded(index) {
          if (frames[index]) return index;
          for (let d = 1; d < config.frameCount; d += 1) {
            if (index - d >= 0 && frames[index - d]) return index - d;
            if (index + d < config.frameCount && frames[index + d]) return index + d;
          }
          return -1;
        },
        onProgress(fn) {
          listeners.add(fn);
          return () => listeners.delete(fn);
        },
      };
    }
    
    function createRenderer(canvas, sequence) {
      const ctx = canvas.getContext("2d", { alpha: false });
      let currentFrame = -1;
      let cssWidth = 0;
      let cssHeight = 0;
    
      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        cssWidth = canvas.clientWidth || window.innerWidth;
        cssHeight = canvas.clientHeight || window.innerHeight;
        const scale = Math.min(1, MAX_CANVAS_WIDTH / (cssWidth * dpr));
        canvas.width = Math.round(cssWidth * dpr * scale);
        canvas.height = Math.round(cssHeight * dpr * scale);
        canvas.style.width = cssWidth + "px";
        canvas.style.height = cssHeight + "px";
        currentFrame = -1; 
      }
    
      function draw(index) {
        const resolved = sequence.nearestLoaded(index);
        if (resolved < 0 || resolved === currentFrame) return;
        const img = sequence.get(resolved);
        if (!img) return;
    
        const cw = canvas.width;
        const chh = canvas.height;
        const scale = Math.max(cw / img.naturalWidth, chh / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
    
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, (cw - dw) / 2, (chh - dh) / 2, dw, dh);
        currentFrame = resolved;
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
     * Everything is deterministic: progress in, style out. No timers, no
     * random. Beats use translate / opacity / blur so the text feels
     * attached to the camera rather than fading like a website widget.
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
    
    function createChoreography({ stage, beatEls, blackEdge }) {
      const beatStates = BEATS.map((beat) => {
        const el = beatEls.querySelector(`[data-beat="${beat.id}"]`);
        return { beat, el, lastAlpha: -1 };
      });
    
      let lastChapter = "";
    
      function apply(progress) {
        for (const state of beatStates) {
          if (!state.el) continue;
          const a = beatAlpha(progress, state.beat);
          if (a === state.lastAlpha) continue;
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
            `perspective(900px) translate3d(0, ${((1 - t) * 18).toFixed(2)}px, ${((1 - t) * -60).toFixed(0)}px)` +
            ` rotateX(${((1 - t) * 4).toFixed(2)}deg)`;
          style.filter = a < 1 ? `blur(${((1 - t) * 5).toFixed(2)}px)` : "none";
          style.letterSpacing = a < 1 ? `${(0.02 * (1 - t)).toFixed(4)}em` : "normal";
        }
    
        if (blackEdge) {
          // Final handoff: the dark monitor screen swallows the frame and
          // Section 2 begins on the same black. Solid colour, no gradient.
          const edge = progress < 0.93 ? 0 : Math.min(1, (progress - 0.93) / 0.07);
          blackEdge.style.opacity = edge.toFixed(3);
          blackEdge.style.visibility = edge > 0 ? "visible" : "hidden";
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
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const buffers = new Map();
      const master = ctx.createGain();
      master.gain.value = 1;
      master.connect(ctx.destination);
    
      let ambient = null;
      let ambientGain = null;
      let enabled = false;
    
      // Section 2: continuous background song (<audio> element)
      const s2Audio = new Audio("assets/audio/section2enter_final.mp3");
      s2Audio.preload = "auto";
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
    
        // Load Section 1 Ambient (softly underneath until section 2)
        if (!ambient) {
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
    
      /**
       * Called every frame from main.js.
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
    
        // Ensure playback continues if buffering paused it
        if (s2Audio.paused) {
          s2Audio.play().catch(() => {});
        }
    
        const inSection2OrBeyond = progress > 0 || progress1 > 0.987;
        if (inSection2OrBeyond && ambientGain) {
          ambientGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
        }
    
        const targetVolume = inSection2OrBeyond ? 0.8 : 0.55;
        if (s2Audio.volume < targetVolume) {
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
     * Fast loading state: shows the dual-circle loader briefly while the first
     * frame readies, then reveals the sound gate so entering with sound
     * unlocks audio immediately.
     */
    
    function createLoader() {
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
    
    exports.createLoader = createLoader;
    
  },
  "ui/chapters.js": function(__req, exports) {
    /**
     * Chapter system: the fixed name mark top-left, the film-chapter label
     * top-right that turns into an INDEX button once the visitor leaves the
     * journey, and the minimal anchor menu behind it.
     */
    
    const { CHAPTERS } = __req("config.js");
    const { portfolio } = __req("data/portfolio.js");
    
    const INDEX_LINKS = [
      { label: "Work", href: "#work" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "Evidence", href: "#evidence" },
      { label: "Goals", href: "#goals" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ];
    
    function createChapters({ audio }) {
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
          if (target) {
            target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
          }
          setMenu(false);
        }
      });
    
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
      });
    
      mark.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      });
    
      return { renderChapter };
    }
    
    exports.createChapters = createChapters;
    
  },
  "ui/cursor.js": function(__req, exports) {
    const INTERACTIVE = 'a, button, [data-cursor]';
    
    function createCursor() {
      if (!window.matchMedia("(pointer: fine)").matches) return null;
    
      const root = document.getElementById("cursor");
      const labelEl = root.querySelector("[data-cursor-label]");
    
      let x = -100;
      let y = -100;
      let shownX = x;
      let shownY = y;
      let raf = 0;
    
      document.addEventListener("pointermove", (event) => {
        x = event.clientX;
        y = event.clientY;
        root.classList.add("is-visible");
      }, { passive: true });
    
      document.addEventListener("pointerdown", () => root.classList.add("is-down"));
      document.addEventListener("pointerup", () => root.classList.remove("is-down"));
    
      document.addEventListener("pointerover", (event) => {
        const target = event.target.closest(INTERACTIVE);
        if (target) {
          labelEl.textContent = target.dataset.cursor || "";
          root.classList.add("is-active");
        } else {
          root.classList.remove("is-active");
          labelEl.textContent = "";
        }
      });
    
      document.addEventListener("pointerleave", () => root.classList.remove("is-visible"));
      document.addEventListener("pointerenter", () => root.classList.add("is-visible"));
    
      let lastTime = performance.now();
      function tick(now) {
        const dt = Math.min((now - lastTime) / 16.667, 4);
        lastTime = now;
        
        const ease = 0.25;
        const factor = 1 - Math.pow(1 - ease, dt);
    
        shownX += (x - shownX) * factor;
        shownY += (y - shownY) * factor;
        root.style.transform = `translate3d(${shownX.toFixed(1)}px, ${shownY.toFixed(1)}px, 0)`;
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    
      return {
        destroy() {
          cancelAnimationFrame(raf);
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
    function initMeteors(containerId, count = 20) {
      const container = document.getElementById(containerId);
      if (!container) return;
    
      for (let i = 0; i < count; i++) {
        const meteor = document.createElement("span");
        meteor.className = "meteor";
        
        meteor.style.top = Math.floor(Math.random() * window.innerHeight * 0.8) + "px";
        meteor.style.left = Math.floor(Math.random() * window.innerWidth * 1.5) + "px";
        meteor.style.animationDelay = (Math.random() * 0.6 + 0.2) + "s";
        meteor.style.animationDuration = Math.floor(Math.random() * 8 + 2) + "s";
        
        container.appendChild(meteor);
      }
    }
    exports.initMeteors = initMeteors;
    
  },
  "main.js": function(__req, exports) {
    /**
     * Boot sequence.
     *
     *   loader -> poster + neighbour frames -> camera loop starts
     *
     * The camera (shared rAF) is the single heartbeat: it drives the canvas
     * renderer, the beat choreography, the chapter label, the audio cues
     * and the debug overlay. High-frequency state never touches layout or
     * per-element React-style rebinds; everything writes style/canvas
     * directly.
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
    journeyEl.style.height = `${JOURNEY.scrollVh}vh`;
    const stageEl = document.getElementById("stage");
    const canvas = document.getElementById("film");
    const beatLayer = document.getElementById("beats");
    const indicator = document.getElementById("scroll-indicator");
    
    // Section 2: Portrait
    const portraitEl = document.getElementById("portrait-section");
    const portraitCanvas = document.getElementById("portrait-film");
    const portraitTitles = document.getElementById("portrait-titles");
    const portraitChapters = document.querySelectorAll(".portrait-chapter");
    
    // Initialize Meteors
    initMeteors("meteors-container", 30);
    
    // Static poster
    const poster = document.getElementById("poster");
    const posterImg = new Image();
    posterImg.src = `${SEQUENCE.path}frame-${String(JOURNEY.posterFrame).padStart(SEQUENCE.padding, "0")}.${SEQUENCE.extension}`;
    posterImg.onload = () => poster.appendChild(posterImg);
    
    // World
    renderContent(document.getElementById("world"));
    renderBeats(beatLayer);
    
    // First Sequence
    const sequence = createSequence(SEQUENCE);
    const renderer = createRenderer(canvas, sequence);
    
    // Second Sequence
    const pSequence = createSequence(PORTRAIT_SEQUENCE);
    const pRenderer = createRenderer(portraitCanvas, pSequence);
    
    const reduced = prefersReducedMotion();
    const choreography = createChoreography({
      stage: stageEl,
      beatEls: beatLayer,
      blackEdge: document.getElementById("black-edge"),
    });
    const audio = createAudio();
    const chapters = createChapters({ audio });
    const loader = createLoader();
    const sound = createSoundControl({ audio });
    const debug = createDebug();
    const cursor = createCursor();
    if (audio && sound) attachHoverBlips(audio);
    
    // Visual click ripple effect
    document.addEventListener("click", (e) => {
      const ripple = document.createElement("div");
      ripple.className = "click-ripple";
      ripple.style.left = e.clientX + "px";
      ripple.style.top = e.clientY + "px";
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
    document.addEventListener("contextmenu", (e) => e.preventDefault());
    
    function resize() {
      renderer.resize();
      pRenderer.resize();
    }
    window.addEventListener("resize", resize, { passive: true });
    resize();
    
    // The single render heartbeat.
    const camera = createCamera();
    let indicatorHidden = false;
    let hasPlayedTurnStart = false;
    
    camera.onChange((smoothY, velocity) => {
      // --- Section 1: House Sequence ---
      const progress1 = journeyProgress(smoothY, journeyEl);
      const frameIndex1 = Math.min(
        sequence.frameCount - 1,
        Math.floor(progress1 * (sequence.frameCount - 1)),
      );
    
      if (!reduced) {
        renderer.draw(frameIndex1);
        const dolly = 1 + 0.05 * progress1;
        const drift = Math.max(-8, Math.min(8, velocity * 0.05));
        canvas.style.transform = `translate3d(0, ${drift.toFixed(2)}px, 0) scale(${dolly.toFixed(4)})`;
      }
      choreography.apply(progress1);
    
      const inJourney = smoothY < journeyEl.offsetTop + journeyEl.offsetHeight - window.innerHeight;
      const targetFrame1 = Math.max(1, Math.min(SEQUENCE.frameCount, Math.ceil(progress1 * SEQUENCE.frameCount)));
      renderer.draw(targetFrame1);
      if (audio) audio.updateCues(targetFrame1);
      choreography.applyChapter(progress1, inJourney, chapters.renderChapter);
    
      // --- Section 2: Portrait Sequence ---
      const progress2 = journeyProgress(smoothY, portraitEl);
      
      // Start section 2 song early (last 3 frames of section 1 = ~0.987)
      if (audio) audio.updateSection2Audio(progress2, progress1);
    
      if (progress2 >= 0 && progress2 <= 1) {
        const frameIndex2 = Math.min(
          pSequence.frameCount - 1,
          Math.floor(progress2 * (pSequence.frameCount - 1)),
        );
    
        if (!reduced) {
          pRenderer.draw(frameIndex2);
        }
    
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
          const p = (progress2 - 0.15) / 0.10;
          titleOpacity = 1 - p;
          titleY = -30 * p;
        }
        
        if (reduced) {
          portraitTitles.style.opacity = progress2 < 0.25 ? 1 : 0;
          portraitTitles.style.transform = `none`;
        } else {
          portraitTitles.style.opacity = titleOpacity.toFixed(2);
          portraitTitles.style.transform = `translateY(${titleY.toFixed(1)}px)`;
        }
    
        // Chapters 1 to 6 animations (distributed from 0.3 to 0.95)
        portraitChapters.forEach((chap, i) => {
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
          
          // Final chapter stays pinned at the end
          if (i === 5 && progress2 > fadeOutStart) {
            opacity = 1;
            y = 0;
          }
          
          if (reduced) {
            chap.style.opacity = (progress2 >= start && (i === 5 || progress2 <= fadeOutStart)) ? 1 : 0;
            chap.style.transform = `none`;
          } else {
            chap.style.opacity = opacity.toFixed(2);
            chap.style.transform = `translateY(${y.toFixed(1)}px)`;
          }
        });
    
        // Example audio hook for turning
        if (progress2 > 0.15 && !hasPlayedTurnStart && audio) {
          hasPlayedTurnStart = true;
          audio.blip("hover"); // Placeholder until fonk is added
        } else if (progress2 < 0.10) {
          hasPlayedTurnStart = false;
        }
      }
    
      if (!indicatorHidden) {
        const showIndicator = progress1 < 0.015 && smoothY < 40;
        indicator.classList.toggle("is-hidden", !showIndicator);
        if (!showIndicator) indicatorHidden = true;
      }
    
      if (debug) debug.update({ progress: progress1, frame: frameIndex1, loaded: sequence.loadedCount });
    });
    
    // Progressive loading
    sequence.start().then(() => {
      renderer.draw(0);
      if (!reduced) {
        poster.classList.add("is-dimmed");
      } else {
        canvas.classList.add("is-hidden");
      }
      document.body.classList.add("is-ready");
      loader.dismiss();
      
      // Load background for section 1, then queue section 2
      sequence.loadBackground().then(() => {
        pSequence.start().then(() => pSequence.loadBackground());
      });
    });
    
    sequence.onProgress(() => {
      loader.setProgress(sequence.loadedCount, sequence.frameCount);
    });
    loader.setProgress(0, sequence.frameCount);
    
    createReveal();
    
  }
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
