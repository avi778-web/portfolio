/**
 * Audio architecture.
 *
 * Event-based only: cues fire when journey progress crosses their
 * threshold upward, one-shot, re-armed after the visitor retreats past
 * the threshold minus hysteresis. Missing files disable their own cue
 * silently. Nothing audible happens before the visitor enables sound.
 */

import { AUDIO, AUDIO_CUES } from "../config.js";

export function createAudio() {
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
