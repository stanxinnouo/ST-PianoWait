(() => {
  const ROOT_ID = "st-piano-root";
  const STYLE_ID = "st-piano-style";
  const oldRoot = document.getElementById(ROOT_ID);
  if (oldRoot) oldRoot.remove();

  const APPLE_SVG = `
    <svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
      <path d="M32 18 C26 10 10 11 8 28 C6 44 18 56 32 58 C46 56 58 44 56 28 C54 11 38 10 32 18 Z"
            fill="rgba(232, 248, 240, 0.72)" stroke="#367364" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 20 C27 13 13 14 11.5 28.5 C10 42.5 20 52.5 32 54.5 C44 52.5 54 42.5 52.5 28.5 C51 14 37 13 32 20 Z"
            fill="none" stroke="rgba(255,255,255,0.95)" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M32 18 C31.4 12 33 7 36.4 4" fill="none" stroke="#4C7D5D" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M35 11 C41 3.6 51 4.2 54.6 8.2 C48.8 14.8 40.6 15.2 35 11 Z"
            fill="#9FD6B6" stroke="#367364" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M37.4 10.8 C42 9.6 47 9.4 51.4 9" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
      <path d="M15.5 27 C17.2 20.5 22 17.4 26.8 17.2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="14" cy="35" r="1.4" fill="#FFFFFF" opacity="0.92"/>
    </svg>
  `;

  const CSS = `
#${ROOT_ID} {
  --pn-bg: rgba(250, 252, 251, 0.97);
  --pn-border: rgba(54, 115, 100, 0.24);
  --pn-ink: #263F37;
  --pn-soft: #58746B;
  --pn-accent: #367364;
  font-family: "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, sans-serif;
  position: fixed;
  left: 0;
  top: 0;
  width: 50px;
  height: 50px;
  z-index: 2147483000;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

#${ROOT_ID} * { box-sizing: border-box; }

#${ROOT_ID} .pn-fab {
  pointer-events: auto;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 24%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.28) 46%, rgba(214,240,227,0.62) 100%);
  border: 1px solid rgba(54, 115, 100, 0.28);
  box-shadow:
    inset 0 1.5px 1px rgba(255,255,255,0.98),
    inset 0 -2px 3px rgba(54,115,100,0.16),
    0 4px 14px rgba(24,34,31,0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: none;
  transition: transform .15s ease, box-shadow .15s ease;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
#${ROOT_ID} .pn-fab:active { transform: scale(0.94); }
#${ROOT_ID} .pn-fab svg { display: block; filter: drop-shadow(0 1px 1px rgba(255,255,255,0.85)); pointer-events: none; }

#${ROOT_ID} .pn-fab.pn-pulse svg {
  animation: pnAppleWiggle 1.2s ease-in-out infinite;
}
@keyframes pnAppleWiggle {
  0%, 100% { transform: rotate(-5deg) scale(1); }
  50% { transform: rotate(6deg) scale(1.06); }
}

#${ROOT_ID} .pn-panel {
  pointer-events: auto;
  position: absolute;
  width: min(382px, calc(100vw - 14px));
  max-height: min(82dvh, 620px);
  overflow-y: auto;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.78), rgba(255,255,255,0) 42px),
    var(--pn-bg);
  border: 1px solid var(--pn-border);
  border-radius: 16px;
  box-shadow:
    inset 0 0 0 2px rgba(255,255,255,0.65),
    0 12px 30px rgba(20, 38, 32, 0.18);
  padding: 8px 9px 9px;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition: opacity .2s ease, transform .2s ease;
  scrollbar-width: thin;
}
#${ROOT_ID}.pn-collapsed .pn-panel {
  opacity: 0;
  transform: scale(0.95);
  pointer-events: none;
  display: none !important;
}

#${ROOT_ID} .pn-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 6px;
}
#${ROOT_ID} .pn-title-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
#${ROOT_ID} .pn-title-apple { width: 18px; height: 18px; flex: 0 0 18px; }
#${ROOT_ID} .pn-title { font-size: 12px; font-weight: 700; color: var(--pn-ink); white-space: nowrap; }
#${ROOT_ID} .pn-range { font-size: 10px; color: var(--pn-soft); font-weight: 600; margin-left: 2px; }
#${ROOT_ID} .pn-actions { display: flex; align-items: center; gap: 4px; }

#${ROOT_ID} .pn-btn {
  height: 24px;
  min-width: 24px;
  padding: 0 7px;
  border-radius: 7px;
  border: 1px solid rgba(54, 115, 100, 0.22);
  background: linear-gradient(180deg, #FFFFFF, #EAF4EF);
  color: var(--pn-ink);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  box-shadow: inset 0 1px 1px rgba(255,255,255,0.92);
  white-space: nowrap;
}
#${ROOT_ID} .pn-btn:active,
#${ROOT_ID} .pn-btn.pn-active {
  background: #D8EDE4;
  border-color: var(--pn-accent);
  color: #1E4F43;
}

#${ROOT_ID} .pn-track-box {
  background: rgba(238, 247, 243, 0.78);
  border: 1px solid rgba(54, 115, 100, 0.18);
  border-radius: 10px;
  padding: 6px 7px;
  margin-bottom: 6px;
}
#${ROOT_ID} .pn-track-row1 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  margin-bottom: 4px;
}
#${ROOT_ID} .pn-track-tools {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
#${ROOT_ID} .pn-file-label {
  position: relative;
  overflow: hidden;
  display: inline-flex;
}
#${ROOT_ID} .pn-file-label input[type="file"] {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
  width: 100%;
  height: 100%;
}
#${ROOT_ID} .pn-track-info {
  font-size: 10px;
  color: var(--pn-soft);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}
#${ROOT_ID} .pn-progress-wrap {
  height: 5px;
  border-radius: 999px;
  background: rgba(54,115,100,0.14);
  overflow: hidden;
  margin-bottom: 4px;
}
#${ROOT_ID} .pn-progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #6AB393, #367364);
  border-radius: inherit;
  transition: width .08s linear;
}
#${ROOT_ID} .pn-target-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10px;
  color: #2E564B;
  font-weight: 600;
}
#${ROOT_ID} .pn-target-notes {
  color: #1F6B56;
  font-weight: 700;
  letter-spacing: 0.03em;
}

#${ROOT_ID} .pn-oct-row {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 6px;
}
#${ROOT_ID} .pn-presets {
  display: flex;
  gap: 3px;
  overflow-x: auto;
  flex: 1;
  scrollbar-width: none;
}
#${ROOT_ID} .pn-presets::-webkit-scrollbar { display: none; }
#${ROOT_ID} .pn-preset {
  flex: 0 0 auto;
  height: 22px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid rgba(54,115,100,0.18);
  background: #F3F9F6;
  color: var(--pn-soft);
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}
#${ROOT_ID} .pn-preset.pn-active {
  background: #D7EEE4;
  color: #1F5749;
  border-color: var(--pn-accent);
}

#${ROOT_ID} .pn-keys-wrap {
  position: relative;
  width: 100%;
  height: 116px;
  border-radius: 9px;
  background: linear-gradient(180deg, #1B2B27, #263B35);
  padding: 3px;
  overflow: hidden;
  touch-action: none;
  box-shadow: inset 0 2px 7px rgba(0,0,0,0.42);
}
#${ROOT_ID} .pn-keys {
  position: relative;
  width: 100%;
  height: 100%;
  touch-action: none;
}
#${ROOT_ID} .pn-key {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 0 0 5px 5px;
  cursor: pointer;
  touch-action: none;
  transition: background-color .04s linear, transform .04s linear, box-shadow .08s ease;
}
#${ROOT_ID} .pn-key-w {
  background: linear-gradient(180deg, #FFFFFF 0%, #F4FAF7 86%, #DBECE4 100%);
  border: 1px solid #B7CFC5;
  border-top: 0;
  box-shadow: inset 0 -2.5px 3px rgba(36, 69, 58, 0.18);
  z-index: 1;
}
#${ROOT_ID} .pn-key-w.pn-target {
  background: linear-gradient(180deg, #D7F5E8 0%, #A9E3C9 100%) !important;
  box-shadow: inset 0 0 8px rgba(46, 150, 110, 0.55), 0 0 8px rgba(74, 184, 140, 0.65) !important;
}
#${ROOT_ID} .pn-key-w.pn-down {
  background: linear-gradient(180deg, #D2EFE4 0%, #B5DDD0 100%);
  transform: translateY(1px);
}
#${ROOT_ID} .pn-key-b {
  background: linear-gradient(180deg, #334C45 0%, #192824 100%);
  border: 1px solid #111C19;
  border-top: 0;
  height: 62% !important;
  border-radius: 0 0 4px 4px;
  box-shadow: inset 0 -2px 2px rgba(255,255,255,0.14), 0 2px 3px rgba(0,0,0,0.35);
  z-index: 2;
}
#${ROOT_ID} .pn-key-b.pn-target {
  background: linear-gradient(180deg, #5EC89E 0%, #2F8769 100%) !important;
  box-shadow: inset 0 1px 2px rgba(255,255,255,0.5), 0 0 9px rgba(74, 208, 158, 0.85) !important;
}
#${ROOT_ID} .pn-key-b.pn-down {
  background: linear-gradient(180deg, #4E8575 0%, #2D574D 100%);
  transform: translateY(1px);
}
#${ROOT_ID} .pn-key-label {
  position: absolute;
  left: 50%;
  bottom: 4px;
  transform: translateX(-50%);
  font-size: 8px;
  color: rgba(38, 63, 55, 0.54);
  pointer-events: none;
  white-space: nowrap;
}

#${ROOT_ID} .pn-bottom {
  margin-top: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10px;
  color: var(--pn-soft);
}
#${ROOT_ID} .pn-vol {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}
#${ROOT_ID} .pn-vol input[type="range"] {
  flex: 1;
  height: 4px !important;
  min-width: 42px;
}
#${ROOT_ID} .pn-pedal {
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid rgba(54,115,100,0.24);
  background: #F4FAF7;
  color: var(--pn-soft);
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}
#${ROOT_ID} .pn-pedal.pn-on {
  background: #367364;
  color: #FFFFFF;
  border-color: #2A5C4F;
}
@media (max-width: 440px) {
  #${ROOT_ID} .pn-keys-wrap { height: 108px; }
}
`;

  function injectStyle() {
    const existing = document.getElementById(STYLE_ID);
    if (existing) existing.remove();
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  // ===== 状态先声明 =====
  const BLACK_PCS = new Set([1, 3, 6, 8, 10]);
  const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const PRESETS = [
    { label: "A0-B1", start: 21, end: 35 },
    { label: "C2-B3", start: 36, end: 59 },
    { label: "C3-B4", start: 48, end: 71 },
    { label: "C4-B5", start: 60, end: 83 },
    { label: "C5-B6", start: 72, end: 95 },
    { label: "C6-C8", start: 84, end: 108 }
  ];

  let currentPresetIdx = 3;
  let keyElems = [];
  let activeTargets = new Set();
  let trackMode = "none";

  let autoSound = true;
  let midiEvents = [];
  let trackDuration = 0;
  let trackPlaying = false;
  let trackPaused = false;
  let playStartTime = 0;
  let pauseElapsed = 0;
  let rafId = null;
  let audioEl = null;
  let audioAnalyser = null;
  let audioSourceNode = null;
  let audioRafId = null;

  function midiName(m) {
    if (m < 0 || m > 127) return "";
    return NOTE_NAMES[m % 12] + (Math.floor(m / 12) - 1);
  }

  // ==================== 音频引擎 ====================
  let audioCtx = null;
  let masterGain = null;
  let sustainOn = false;
  let volume = 0.85;

  const allVoices = new Map();
  const sustainedVoices = new Set();

  function ensureAudio() {
    try {
      if (audioCtx) {
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();

      masterGain = audioCtx.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(audioCtx.destination);

      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function unlockAudioOnGesture() {
    const ctx = ensureAudio();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }
  document.addEventListener("touchend", unlockAudioOnGesture, { passive: true });
  document.addEventListener("click", unlockAudioOnGesture, { passive: true });

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function playNoteRaw(midi, velocity = 0.86) {
    const ctx = ensureAudio();
    if (!ctx) return;
    if (midi < 21 || midi > 108) return;

    const trigger = () => schedulePianoVoice(ctx, midi, velocity);

    if (ctx.state === "running") {
      trigger();
    } else {
      ctx.resume().then(() => {
        if (ctx.state === "running") trigger();
      }).catch(() => {});
    }
  }

  function schedulePianoVoice(ctx, midi, velocity = 0.86) {
    try {
      if (allVoices.has(midi)) {
        try { allVoices.get(midi).stop(true); } catch (e) {}
        allVoices.delete(midi);
      }
      sustainedVoices.delete(midi);

      const now = ctx.currentTime + 0.005;
      const freq = midiToFreq(midi);
      const vel = Math.max(0.2, Math.min(1, velocity));

      const outGain = ctx.createGain();
      outGain.gain.setValueAtTime(0.0001, now);
      outGain.gain.linearRampToValueAtTime(0.95 * vel, now + 0.005);

      const dur = Math.max(0.85, 4.0 - (midi - 21) * 0.028);
      outGain.gain.exponentialRampToValueAtTime(0.32 * vel, now + dur * 0.3);
      outGain.gain.exponentialRampToValueAtTime(0.08 * vel, now + dur);

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      const startCut = Math.min(17500, Math.max(7500, freq * 15 + 2600));
      const endCut = Math.min(10500, Math.max(2400, freq * 6.5 + 900));
      lp.frequency.setValueAtTime(startCut, now);
      lp.frequency.exponentialRampToValueAtTime(endCut, now + dur * 0.65);
      lp.Q.value = 0.5;

      const nodesToStop = [];

      const detunes = [-3.0, 0.4, 3.6];
      const mainTypes = ["triangle", "sine", "triangle"];
      const mainGains = [0.45, 0.5, 0.28];
      detunes.forEach((det, idx) => {
        const osc = ctx.createOscillator();
        osc.type = mainTypes[idx];
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(det, now);
        const g = ctx.createGain();
        g.gain.value = mainGains[idx];
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        nodesToStop.push(osc);
      });

      const partials = [
        { m: 2, g: 0.28, det: 2.0, d: 0.55 },
        { m: 3, g: 0.20, det: -1.5, d: 0.42 },
        { m: 4, g: 0.14, det: 1.7, d: 0.30 },
        { m: 5, g: 0.09, det: -2.2, d: 0.22 },
        { m: 6, g: 0.06, det: 1.2, d: 0.16 },
        { m: 8, g: 0.04, det: -1.0, d: 0.11 }
      ];
      partials.forEach(p => {
        const f = freq * p.m;
        if (f > 18500) return;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        osc.detune.setValueAtTime(p.det, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.g * (0.75 + vel * 0.45), now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.09, p.d * (1.8 - (midi - 21) * 0.008)));
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        osc.stop(now + Math.max(0.14, p.d * 2.2));
      });

      try {
        const carrier = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const modGain = ctx.createGain();
        const fmGain = ctx.createGain();

        carrier.type = "sine";
        mod.type = "sine";
        carrier.frequency.setValueAtTime(freq * 2, now);
        mod.frequency.setValueAtTime(freq * 3.01, now);

        modGain.gain.setValueAtTime(freq * 1.4, now);
        modGain.gain.exponentialRampToValueAtTime(1, now + 0.05);

        fmGain.gain.setValueAtTime(0.22 * vel, now);
        fmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

        mod.connect(modGain);
        modGain.connect(carrier.frequency);
        carrier.connect(fmGain);
        fmGain.connect(lp);

        carrier.start(now);
        mod.start(now);
        carrier.stop(now + 0.12);
        mod.stop(now + 0.12);
      } catch (e) {}

      try {
        const noiseLen = Math.floor(ctx.sampleRate * 0.022);
        const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
        const nd = noiseBuf.getChannelData(0);
        for (let i = 0; i < noiseLen; i++) {
          nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / noiseLen, 1.4);
        }
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        const noiseBP = ctx.createBiquadFilter();
        noiseBP.type = "bandpass";
        noiseBP.frequency.value = Math.min(6500, Math.max(1500, freq * 4.5));
        noiseBP.Q.value = 1.0;
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.15 * vel, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

        noiseSrc.connect(noiseBP);
        noiseBP.connect(noiseGain);
        noiseGain.connect(lp);
        noiseSrc.start(now);
      } catch (e) {}

      try {
        const delay = ctx.createDelay(0.6);
        delay.delayTime.value = 0.085;
        const fb = ctx.createGain();
        fb.gain.value = 0.26;
        const wet = ctx.createGain();
        wet.gain.value = 0.22;

        lp.connect(outGain);
        outGain.connect(masterGain);
        outGain.connect(delay);
        delay.connect(fb);
        fb.connect(delay);
        delay.connect(wet);
        wet.connect(masterGain);
      } catch (e) {
        try { lp.connect(outGain); outGain.connect(masterGain); } catch (err) {}
      }

      let stopped = false;
      const stop = (immediate = false) => {
        if (stopped) return;
        stopped = true;
        const t = ctx.currentTime;
        const rel = immediate ? 0.03 : (sustainOn ? 0.42 : 0.16);
        try {
          outGain.gain.cancelScheduledValues(t);
          outGain.gain.setValueAtTime(Math.max(0.0001, outGain.gain.value), t);
          outGain.gain.exponentialRampToValueAtTime(0.0001, t + rel);
        } catch (e) {}
        setTimeout(() => {
          nodesToStop.forEach(o => { try { o.stop(); } catch (e) {} });
          try { outGain.disconnect(); lp.disconnect(); } catch (e) {}
        }, rel * 1000 + 90);
      };

      const voice = { stop };
      allVoices.set(midi, voice);
      return voice;
    } catch (e) {
      return null;
    }
  }

  function releaseNote(midi) {
    const v = allVoices.get(midi);
    if (!v) return;
    if (sustainOn) {
      sustainedVoices.add(midi);
      allVoices.delete(midi);
    } else {
      v.stop(false);
      allVoices.delete(midi);
    }
  }

  function liftSustain() {
    sustainedVoices.forEach(midi => {
      const v = allVoices.get(midi);
      if (v) { v.stop(false); allVoices.delete(midi); }
    });
    sustainedVoices.clear();
  }

  // ==================== UI ====================
  injectStyle();

  const root = document.createElement("div");
  root.id = ROOT_ID;
  root.className = "pn-collapsed";

  root.innerHTML = `
    <div class="pn-panel">
      <div class="pn-top">
        <div class="pn-title-wrap">
          <span class="pn-title-apple">${APPLE_SVG}</span>
          <span class="pn-title">等回复小钢琴</span>
          <span class="pn-range" id="pn-range-label">C4 - B5</span>
        </div>
        <div class="pn-actions">
          <button class="pn-btn" id="pn-close-btn" title="收起">×</button>
        </div>
      </div>

      <div class="pn-track-box">
        <div class="pn-track-row1">
          <div class="pn-track-tools">
            <label class="pn-btn pn-file-label" title="导入 MIDI / 音频 / 音符谱">
              📂 导入曲目
              <input type="file" id="pn-file-input" accept=".mid,.midi,.mp3,.wav,.m4a,.ogg,.flac,.txt,.json,audio/*">
            </label>
            <button class="pn-btn" id="pn-play-btn" title="播放/暂停曲目">▶</button>
            <button class="pn-btn" id="pn-auto-btn" title="自动发声开关">发声:开</button>
            <button class="pn-btn" id="pn-demo-btn" title="Una Mattina">Una Mattina</button>
          </div>
        </div>
        <div class="pn-progress-wrap"><div class="pn-progress-bar" id="pn-progress-bar"></div></div>
        <div class="pn-track-info" id="pn-track-info">未导入曲目（支持 MIDI / MP3 / 文本音符）</div>
        <div class="pn-target-line">
          <span>目标键：</span>
          <span class="pn-target-notes" id="pn-target-notes">—</span>
        </div>
      </div>

      <div class="pn-oct-row">
        <button class="pn-btn" id="pn-oct-down">&lt;</button>
        <div class="pn-presets" id="pn-presets"></div>
        <button class="pn-btn" id="pn-oct-up">&gt;</button>
      </div>

      <div class="pn-keys-wrap" id="pn-keys-wrap">
        <div class="pn-keys" id="pn-keys"></div>
      </div>

      <div class="pn-bottom">
        <div class="pn-vol">
          <span>音量</span>
          <input type="range" id="pn-vol-range" min="0" max="1" step="0.01" value="0.85">
        </div>
        <button class="pn-pedal" id="pn-pedal-btn">延音</button>
      </div>
    </div>
    <div class="pn-fab" id="pn-fab" title="打开小钢琴（可拖动）">${APPLE_SVG}</div>
  `;

  document.body.appendChild(root);

  const fab = root.querySelector("#pn-fab");
  const panel = root.querySelector(".pn-panel");
  const keysWrap = root.querySelector("#pn-keys-wrap");
  const keysBox = root.querySelector("#pn-keys");
  const rangeLabel = root.querySelector("#pn-range-label");
  const presetsBox = root.querySelector("#pn-presets");
  const volRange = root.querySelector("#pn-vol-range");
  const pedalBtn = root.querySelector("#pn-pedal-btn");
  const demoBtn = root.querySelector("#pn-demo-btn");
  const fileInput = root.querySelector("#pn-file-input");
  const playBtn = root.querySelector("#pn-play-btn");
  const autoBtn = root.querySelector("#pn-auto-btn");
  const progressBar = root.querySelector("#pn-progress-bar");
  const trackInfo = root.querySelector("#pn-track-info");
  const targetNotesEl = root.querySelector("#pn-target-notes");

  // ==================== 位置与面板定位 ====================
  const POS_KEY = "st-piano-fab-pos-v4";

  function clampPos(left, top) {
    const size = 50;
    const maxL = Math.max(6, window.innerWidth - size - 6);
    const maxT = Math.max(6, window.innerHeight - size - 6);
    return {
      left: Math.max(6, Math.min(maxL, left)),
      top: Math.max(6, Math.min(maxT, top))
    };
  }

  function applyRootPos(left, top) {
    const p = clampPos(left, top);
    root.style.left = p.left + "px";
    root.style.top = p.top + "px";
  }

  (function restorePos() {
    try {
      const saved = JSON.parse(localStorage.getItem(POS_KEY) || "null");
      if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
        applyRootPos(saved.left, saved.top);
        return;
      }
    } catch (e) {}
    applyRootPos(window.innerWidth - 62, window.innerHeight - 150);
  })();

  window.addEventListener("resize", () => {
    const r = root.getBoundingClientRect();
    applyRootPos(r.left, r.top);
    updatePanelPlacement();
  });

  function updatePanelPlacement() {
    if (root.classList.contains("pn-collapsed")) return;
    try {
      const r = root.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const panelW = Math.min(382, vw - 14);
      const panelH = Math.min(panel.scrollHeight || 420, vh * 0.85, 620);

      let absLeft = r.left;
      if (r.left + panelW > vw - 6) {
        absLeft = r.right - panelW;
      }
      absLeft = Math.max(7, Math.min(vw - panelW - 7, absLeft));

      let absTop = r.top - panelH - 10;
      if (absTop < 8) {
        absTop = r.bottom + 10;
      }
      if (absTop + panelH > vh - 8) {
        absTop = vh - panelH - 8;
      }
      absTop = Math.max(8, absTop);

      panel.style.left = `${absLeft - r.left}px`;
      panel.style.top = `${absTop - r.top}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
    } catch (e) {}
  }

  function setCollapsed(collapsed) {
    root.classList.toggle("pn-collapsed", collapsed);
    if (!collapsed) {
      try { unlockAudioOnGesture(); } catch (e) {}
      requestAnimationFrame(() => {
        updatePanelPlacement();
        setTimeout(updatePanelPlacement, 60);
      });
    }
  }

  // ==================== 拖动与轻点 ====================
  let dragState = null;
  let suppressClick = false;

  fab.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    try { unlockAudioOnGesture(); } catch (err) {}
    const rect = root.getBoundingClientRect();
    dragState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
      moved: false
    };
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragState || dragState.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) > 7) {
      dragState.moved = true;
    }
    if (dragState.moved) {
      applyRootPos(dragState.origLeft + dx, dragState.origTop + dy);
      updatePanelPlacement();
    }
  }, { passive: true });

  window.addEventListener("pointerup", (e) => {
    if (!dragState || dragState.pointerId !== e.pointerId) return;
    const moved = dragState.moved;
    dragState = null;

    const r = root.getBoundingClientRect();
    try { localStorage.setItem(POS_KEY, JSON.stringify({ left: r.left, top: r.top })); } catch (err) {}

    if (!moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 350);
      const collapsed = root.classList.contains("pn-collapsed");
      setCollapsed(!collapsed);
    }
  });

  window.addEventListener("pointercancel", (e) => {
    if (!dragState || dragState.pointerId !== e.pointerId) return;
    dragState = null;
  });

  fab.addEventListener("click", (e) => {
    e.stopPropagation();
    try { unlockAudioOnGesture(); } catch (err) {}
    if (suppressClick) return;
    const collapsed = root.classList.contains("pn-collapsed");
    setCollapsed(!collapsed);
  });

  root.querySelector("#pn-close-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    setCollapsed(true);
  });

  // ==================== 键盘渲染 ====================
  function syncTargetHighlights() {
    keyElems.forEach(k => {
      const isTarget = activeTargets.has(k.midi);
      k.el.classList.toggle("pn-target", isTarget);
    });
    if (activeTargets.size) {
      const names = Array.from(activeTargets).sort((a, b) => a - b).map(midiName);
      targetNotesEl.textContent = names.join(" + ");
    } else {
      targetNotesEl.textContent = "—";
    }
  }

  function renderPresets() {
    presetsBox.innerHTML = "";
    PRESETS.forEach((p, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pn-preset" + (idx === currentPresetIdx ? " pn-active" : "");
      b.textContent = p.label;
      b.addEventListener("click", () => {
        currentPresetIdx = idx;
        renderPresets();
        renderKeyboard();
      });
      presetsBox.appendChild(b);
    });
  }

  root.querySelector("#pn-oct-down").addEventListener("click", () => {
    currentPresetIdx = Math.max(0, currentPresetIdx - 1);
    renderPresets();
    renderKeyboard();
  });
  root.querySelector("#pn-oct-up").addEventListener("click", () => {
    currentPresetIdx = Math.min(PRESETS.length - 1, currentPresetIdx + 1);
    renderPresets();
    renderKeyboard();
  });

  volRange.addEventListener("input", () => {
    volume = parseFloat(volRange.value);
    if (masterGain) masterGain.gain.value = volume;
  });

  pedalBtn.addEventListener("click", () => {
    sustainOn = !sustainOn;
    pedalBtn.classList.toggle("pn-on", sustainOn);
    if (!sustainOn) liftSustain();
  });

  function renderKeyboard() {
    const preset = PRESETS[currentPresetIdx];
    const start = preset.start;
    const end = preset.end;
    rangeLabel.textContent = `${midiName(start)} - ${midiName(end)}`;

    keysBox.innerHTML = "";
    keyElems = [];

    const notes = [];
    for (let m = start; m <= end; m++) notes.push(m);

    const whiteNotes = notes.filter(m => !BLACK_PCS.has(m % 12));
    const whiteCount = whiteNotes.length;
    const whiteWidth = 100 / whiteCount;
    const whiteIndexMap = new Map();
    whiteNotes.forEach((m, i) => whiteIndexMap.set(m, i));

    whiteNotes.forEach((m, i) => {
      const el = document.createElement("div");
      el.className = "pn-key pn-key-w";
      el.dataset.midi = String(m);
      el.style.left = `${i * whiteWidth}%`;
      el.style.width = `${whiteWidth}%`;

      if (m % 12 === 0) {
        const lbl = document.createElement("span");
        lbl.className = "pn-key-label";
        lbl.textContent = midiName(m);
        el.appendChild(lbl);
      }
      keysBox.appendChild(el);
      keyElems.push({ midi: m, el, isBlack: false });
    });

    notes.forEach((m) => {
      if (!BLACK_PCS.has(m % 12)) return;
      let prevWhiteIdx = -1;
      for (let w = m - 1; w >= start; w--) {
        if (!BLACK_PCS.has(w % 12)) {
          prevWhiteIdx = whiteIndexMap.get(w);
          break;
        }
      }
      if (prevWhiteIdx === -1) return;

      const blackW = whiteWidth * 0.62;
      const centerX = (prevWhiteIdx + 1) * whiteWidth;
      const el = document.createElement("div");
      el.className = "pn-key pn-key-b";
      el.dataset.midi = String(m);
      el.style.left = `${centerX - blackW / 2}%`;
      el.style.width = `${blackW}%`;
      keysBox.appendChild(el);
      keyElems.push({ midi: m, el, isBlack: true });
    });

    syncTargetHighlights();
  }

  renderPresets();
  renderKeyboard();

  // ==================== 弹奏触控 ====================
  const pointerMap = new Map();

  function getMidiAtPoint(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const key = el.closest(".pn-key");
    if (!key || !keysBox.contains(key)) return null;
    const m = parseInt(key.dataset.midi, 10);
    return Number.isFinite(m) ? m : null;
  }

  function setKeyVisual(midi, down) {
    const found = keyElems.find(k => k.midi === midi);
    if (found) found.el.classList.toggle("pn-down", down);
  }

  function pointerDownAt(pointerId, x, y) {
    const midi = getMidiAtPoint(x, y);
    if (midi === null) return;
    if (pointerMap.get(pointerId) === midi) return;
    const old = pointerMap.get(pointerId);
    if (old !== undefined) {
      setKeyVisual(old, false);
      releaseNote(old);
    }
    pointerMap.set(pointerId, midi);
    setKeyVisual(midi, true);
    playNoteRaw(midi, 0.9);
  }

  function pointerMoveAt(pointerId, x, y) {
    if (!pointerMap.has(pointerId)) return;
    const midi = getMidiAtPoint(x, y);
    if (midi === null) return;
    const old = pointerMap.get(pointerId);
    if (old === midi) return;
    if (old !== undefined) {
      setKeyVisual(old, false);
      releaseNote(old);
    }
    pointerMap.set(pointerId, midi);
    setKeyVisual(midi, true);
    playNoteRaw(midi, 0.86);
  }

  function pointerUp(pointerId) {
    if (!pointerMap.has(pointerId)) return;
    const old = pointerMap.get(pointerId);
    pointerMap.delete(pointerId);
    if (old !== undefined) {
      setKeyVisual(old, false);
      releaseNote(old);
    }
  }

  keysWrap.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    try { unlockAudioOnGesture(); } catch (err) {}
    try { keysWrap.setPointerCapture(e.pointerId); } catch (err) {}
    pointerDownAt(e.pointerId, e.clientX, e.clientY);
  });

  keysWrap.addEventListener("pointermove", (e) => {
    if (!pointerMap.has(e.pointerId)) return;
    pointerMoveAt(e.pointerId, e.clientX, e.clientY);
  });

  keysWrap.addEventListener("pointerup", (e) => {
    pointerUp(e.pointerId);
  });
  keysWrap.addEventListener("pointercancel", (e) => {
    pointerUp(e.pointerId);
  });

  // ==================== 曲目与引导跟弹 ====================
  function setTargets(midis) {
    const next = new Set(midis);
    if (next.size > 0) {
      const needMidi = Array.from(next)[0];
      const cur = PRESETS[currentPresetIdx];
      if (needMidi < cur.start || needMidi > cur.end) {
        for (let i = 0; i < PRESETS.length; i++) {
          if (needMidi >= PRESETS[i].start && needMidi <= PRESETS[i].end) {
            currentPresetIdx = i;
            renderPresets();
            renderKeyboard();
            break;
          }
        }
      }
    }
    activeTargets = next;
    syncTargetHighlights();
  }

  function stopTrackAudio() {
    if (audioEl) {
      try { audioEl.pause(); } catch (e) {}
      try { audioEl.src = ""; } catch (e) {}
      audioEl = null;
    }
    if (audioRafId) {
      cancelAnimationFrame(audioRafId);
      audioRafId = null;
    }
    if (audioAnalyser) {
      try { audioAnalyser.disconnect(); } catch (e) {}
      audioAnalyser = null;
    }
    if (audioSourceNode) {
      try { audioSourceNode.disconnect(); } catch (e) {}
      audioSourceNode = null;
    }
  }

  function stopPlayback() {
    trackPlaying = false;
    trackPaused = false;
    pauseElapsed = 0;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    stopTrackAudio();
    playBtn.textContent = "▶";
    setTargets([]);
    progressBar.style.width = "0%";
  }

  function parseMidi(arrayBuffer) {
    const data = new Uint8Array(arrayBuffer);
    let pos = 0;

    function readStr(len) {
      let s = "";
      for (let i = 0; i < len; i++) s += String.fromCharCode(data[pos++]);
      return s;
    }
    function readU32() {
      return ((data[pos++] << 24) | (data[pos++] << 16) | (data[pos++] << 8) | data[pos++]) >>> 0;
    }
    function readU16() {
      return (data[pos++] << 8) | data[pos++];
    }
    function readVarLen() {
      let v = 0;
      while (pos < data.length) {
        const b = data[pos++];
        v = (v << 7) | (b & 0x7F);
        if (!(b & 0x80)) break;
      }
      return v;
    }

    if (readStr(4) !== "MThd") throw new Error("不是有效的 MIDI 文件");
    const headerLen = readU32();
    const format = readU16();
    const ntrks = readU16();
    const division = readU16();
    pos += headerLen - 6;

    const ppq = division & 0x8000 ? 480 : Math.max(1, division || 480);
    const tempoEvents = [{ tick: 0, usPerQuarter: 500000 }];
    const rawNotes = [];
    const openNotes = new Map();

    for (let t = 0; t < ntrks && pos + 8 <= data.length; t++) {
      const chunkId = readStr(4);
      const chunkLen = readU32();
      const chunkEnd = Math.min(data.length, pos + chunkLen);
      if (chunkId !== "MTrk") { pos = chunkEnd; continue; }

      let absTick = 0;
      let runningStatus = 0;

      while (pos < chunkEnd) {
        const delta = readVarLen();
        absTick += delta;
        if (pos >= chunkEnd) break;
        let status = data[pos++];

        if (status < 0x80) {
          pos--;
          status = runningStatus;
        } else if (status < 0xF0) {
          runningStatus = status;
        }

        if (status === 0xFF) {
          const type = data[pos++];
          const len = readVarLen();
          if (type === 0x51 && len === 3) {
            const us = (data[pos] << 16) | (data[pos + 1] << 8) | data[pos + 2];
            tempoEvents.push({ tick: absTick, usPerQuarter: us });
          }
          pos += len;
        } else if (status === 0xF0 || status === 0xF7) {
          const len = readVarLen();
          pos += len;
        } else {
          const cmd = status & 0xF0;
          const ch = status & 0x0F;
          if (cmd === 0x80 || cmd === 0x90) {
            const note = data[pos++];
            const vel = data[pos++];
            const key = ch * 128 + note;
            if (cmd === 0x90 && vel > 0) {
              openNotes.set(key, { tick: absTick, midi: note, vel: vel / 127 });
            } else {
              const op = openNotes.get(key);
              if (op) {
                openNotes.delete(key);
                rawNotes.push({
                  midi: op.midi,
                  startTick: op.tick,
                  endTick: absTick,
                  vel: op.vel
                });
              }
            }
          } else if (cmd === 0xA0 || cmd === 0xB0 || cmd === 0xE0) {
            pos += 2;
          } else if (cmd === 0xC0 || cmd === 0xD0) {
            pos += 1;
          } else {
            pos++;
          }
        }
      }

      openNotes.forEach(op => {
        rawNotes.push({
          midi: op.midi,
          startTick: op.tick,
          endTick: absTick,
          vel: op.vel
        });
      });
      openNotes.clear();
      pos = chunkEnd;
    }

    tempoEvents.sort((a, b) => a.tick - b.tick);
    function tickToSec(tick) {
      let sec = 0;
      let lastTick = 0;
      let curUs = 500000;
      for (let i = 0; i < tempoEvents.length; i++) {
        const ev = tempoEvents[i];
        if (ev.tick > tick) break;
        if (ev.tick > lastTick) {
          sec += ((ev.tick - lastTick) / ppq) * (curUs / 1e6);
          lastTick = ev.tick;
        }
        curUs = ev.usPerQuarter;
      }
      sec += ((tick - lastTick) / ppq) * (curUs / 1e6);
      return sec;
    }

    return rawNotes.map(n => {
      const start = tickToSec(n.startTick);
      const end = tickToSec(Math.max(n.endTick, n.startTick + 10));
      return {
        midi: n.midi,
        start,
        dur: Math.max(0.08, end - start),
        vel: Math.max(0.25, Math.min(1, n.vel || 0.8))
      };
    }).sort((a, b) => a.start - b.start).slice(0, 4000);
  }

  function parseTextScore(text) {
    const map = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    const tokens = text.replace(/[|｜,，;；\n\r\t]+/g, " ").trim().split(/\s+/).filter(Boolean);
    const events = [];
    let t = 0;
    const step = 0.42;

    for (const tok of tokens) {
      let m = null;
      if (/^-?\d+(\.\d+)?$/.test(tok)) {
        m = Math.round(parseFloat(tok));
      } else {
        const mm = tok.match(/^([A-Ga-g])([#b]?)(-?\d+)$/);
        if (mm) {
          let base = map[mm[1].toUpperCase()];
          if (mm[2] === "#") base += 1;
          if (mm[2] === "b") base -= 1;
          const oct = parseInt(mm[3], 10);
          m = (oct + 1) * 12 + base;
        }
      }
      if (m !== null && m >= 21 && m <= 108) {
        events.push({ midi: m, start: t, dur: step * 0.9, vel: 0.8 });
      }
      t += step;
    }
    return events;
  }

  function startMidiPlayback(events, name) {
    stopPlayback();
    if (!events.length) {
      trackInfo.textContent = "未解析到可用音符";
      return;
    }
    ensureAudio();
    midiEvents = events;
    trackMode = "midi";
    trackDuration = Math.max(...events.map(e => e.start + e.dur)) + 0.4;
    trackPlaying = true;
    trackPaused = false;
    playStartTime = performance.now() / 1000;
    pauseElapsed = 0;
    playBtn.textContent = "⏸";
    trackInfo.textContent = `曲目：${name}（${events.length} 个音符）`;

    const triggered = new Set();
    const sounding = new Set();

    function frame() {
      if (!trackPlaying) return;
      const now = (performance.now() / 1000) - playStartTime;
      progressBar.style.width = `${Math.min(100, (now / trackDuration) * 100)}%`;

      const currentTargets = new Set();
      events.forEach((ev, idx) => {
        if (now >= ev.start - 0.06 && now <= ev.start + Math.max(0.18, ev.dur)) {
          currentTargets.add(ev.midi);
        }
        if (autoSound && !triggered.has(idx) && now >= ev.start) {
          triggered.add(idx);
          playNoteRaw(ev.midi, ev.vel);
          sounding.add(idx);
          const stopAt = ev.start + Math.min(ev.dur + 0.25, 1.8);
          setTimeout(() => {
            if (sounding.has(idx)) {
              const v = allVoices.get(ev.midi);
              if (v) { v.stop(false); allVoices.delete(ev.midi); }
              sounding.delete(idx);
            }
          }, Math.max(80, (stopAt - now) * 1000));
        }
      });

      setTargets(Array.from(currentTargets).slice(0, 4));

      if (now >= trackDuration) {
        stopPlayback();
        return;
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);
  }

  function startAudioFilePlayback(file) {
    stopPlayback();
    const ctx = ensureAudio();
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audioEl = audio;
    trackMode = "audio";
    trackInfo.textContent = `音乐：${file.name}（实时律动高亮）`;
    progressBar.style.width = "0%";
    playBtn.textContent = "⏸";

    let analyser = null;
    try {
      if (ctx) {
        const srcNode = ctx.createMediaElementSource(audio);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 4096;
        analyser.smoothingTimeConstant = 0.72;
        srcNode.connect(analyser);
        analyser.connect(ctx.destination);
        audioSourceNode = srcNode;
        audioAnalyser = analyser;
      }
    } catch (e) {
      audioAnalyser = null;
    }

    audio.play().catch(() => {});
    trackPlaying = true;

    const freqData = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    let lastOctSwitch = 0;

    function detectLoop() {
      if (!trackPlaying || !audioEl) return;

      if (audio.duration && isFinite(audio.duration)) {
        progressBar.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
      }

      if (audioAnalyser && freqData && audioCtx) {
        audioAnalyser.getByteFrequencyData(freqData);
        const sampleRate = audioCtx.sampleRate;
        const binHz = sampleRate / audioAnalyser.fftSize;
        const peaks = [];

        for (let i = 2; i < freqData.length - 1; i++) {
          const v = freqData[i];
          if (v < 135) continue;
          if (v > freqData[i - 1] && v >= freqData[i + 1]) {
            const hz = i * binHz;
            if (hz >= 55 && hz <= 2100) {
              const midi = Math.round(69 + 12 * Math.log2(hz / 440));
              if (midi >= 21 && midi <= 108) peaks.push({ midi, amp: v });
            }
          }
        }
        peaks.sort((a, b) => b.amp - a.amp);
        const picked = [];
        const seen = new Set();
        for (const p of peaks) {
          if (seen.has(p.midi)) continue;
          seen.add(p.midi);
          picked.push(p.midi);
          if (picked.length >= 3) break;
        }
        if (picked.length) {
          const nowMs = performance.now();
          const cur = PRESETS[currentPresetIdx];
          const main = picked[0];
          if ((main < cur.start || main > cur.end) && nowMs - lastOctSwitch > 240) {
            for (let i = 0; i < PRESETS.length; i++) {
              if (main >= PRESETS[i].start && main <= PRESETS[i].end) {
                currentPresetIdx = i;
                renderPresets();
                renderKeyboard();
                lastOctSwitch = nowMs;
                break;
              }
            }
          }
          setTargets(picked);
        } else {
          setTargets([]);
        }
      }

      if (audio.ended) {
        stopPlayback();
        return;
      }
      audioRafId = requestAnimationFrame(detectLoop);
    }
    audioRafId = requestAnimationFrame(detectLoop);
  }

  fileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    ensureAudio();
    const name = file.name || "曲目";
    const lower = name.toLowerCase();

    try {
      if (lower.endsWith(".mid") || lower.endsWith(".midi")) {
        const buf = await file.arrayBuffer();
        const events = parseMidi(buf);
        startMidiPlayback(events, name);
      } else if (
        lower.endsWith(".mp3") || lower.endsWith(".wav") ||
        lower.endsWith(".m4a") || lower.endsWith(".ogg") ||
        lower.endsWith(".flac") || (file.type && file.type.startsWith("audio/"))
      ) {
        startAudioFilePlayback(file);
      } else if (lower.endsWith(".txt") || lower.endsWith(".json") || file.type.startsWith("text/")) {
        const text = await file.text();
        let events = [];
        if (lower.endsWith(".json")) {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            events = parsed.map((x, i) => ({
              midi: x.midi ?? x.n ?? 60,
              start: x.start ?? x.t ?? i * 0.42,
              dur: x.dur ?? x.d ?? 0.38,
              vel: x.vel ?? 0.8
            }));
          }
        } else {
          events = parseTextScore(text);
        }
        startMidiPlayback(events, name);
      } else {
        trackInfo.textContent = "不支持的文件格式（支持 .mid / .mp3 / .wav / .txt）";
      }
    } catch (err) {
      trackInfo.textContent = "解析失败：" + (err?.message || "未知错误");
    }
    fileInput.value = "";
  });

  playBtn.addEventListener("click", () => {
    ensureAudio();
    if (trackMode === "audio" && audioEl) {
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
        trackPlaying = true;
        playBtn.textContent = "⏸";
      } else {
        audioEl.pause();
        trackPlaying = false;
        playBtn.textContent = "▶";
      }
      return;
    }

    if (trackMode === "midi" && midiEvents.length) {
      if (!trackPlaying) {
        if (trackPaused) {
          playStartTime = performance.now() / 1000 - pauseElapsed;
          trackPaused = false;
        } else {
          playStartTime = performance.now() / 1000;
        }
        trackPlaying = true;
        playBtn.textContent = "⏸";
        const triggered = new Set();
        function resumeFrame() {
          if (!trackPlaying) return;
          const now = (performance.now() / 1000) - playStartTime;
          progressBar.style.width = `${Math.min(100, (now / trackDuration) * 100)}%`;
          const currentTargets = new Set();
          midiEvents.forEach((ev, idx) => {
            if (now >= ev.start - 0.06 && now <= ev.start + Math.max(0.18, ev.dur)) {
              currentTargets.add(ev.midi);
            }
            if (autoSound && !triggered.has(idx) && now >= ev.start) {
              triggered.add(idx);
              playNoteRaw(ev.midi, ev.vel);
              setTimeout(() => {
                const v = allVoices.get(ev.midi);
                if (v) { v.stop(false); allVoices.delete(ev.midi); }
              }, Math.min(1600, Math.max(120, ev.dur * 1000 + 220)));
            }
          });
          setTargets(Array.from(currentTargets).slice(0, 4));
          if (now >= trackDuration) {
            stopPlayback();
            return;
          }
          rafId = requestAnimationFrame(resumeFrame);
        }
        rafId = requestAnimationFrame(resumeFrame);
      } else {
        pauseElapsed = (performance.now() / 1000) - playStartTime;
        trackPlaying = false;
        trackPaused = true;
        if (rafId) cancelAnimationFrame(rafId);
        playBtn.textContent = "▶";
      }
    } else {
      startDemo();
    }
  });

  autoBtn.addEventListener("click", () => {
    autoSound = !autoSound;
    autoBtn.textContent = autoSound ? "发声:开" : "仅提示";
    autoBtn.classList.toggle("pn-active", !autoSound);
  });

  // ==================== 内置小曲：Una Mattina ====================
  let demoTimer = null;
  let demoRaf = null;
  let demoRunning = false;

  const UNA_STEP = 0.38;
  const UNA_TOTAL_BARS = 10;
  const UNA_TOTAL_DUR = UNA_TOTAL_BARS * 8 * UNA_STEP;

  const LH = {
    Dm: [38, 45, 50, 53, 57, 53, 50, 45],
    Bb: [34, 41, 46, 50, 53, 50, 46, 41],
    F:  [41, 48, 53, 57, 60, 57, 53, 48],
    C:  [36, 43, 48, 52, 55, 52, 48, 43]
  };

  const UNA_RH_BARS = [
    [
      [69, 0.0, 1.5], [67, 1.5, 0.5], [65, 2.0, 0.5], [64, 2.5, 0.5],
      [65, 3.0, 0.5], [62, 3.5, 0.5], [64, 4.0, 0.5], [61, 4.5, 0.5], [62, 5.0, 2.4]
    ],
    [
      [74, 0.0, 1.5], [72, 1.5, 0.5], [70, 2.0, 0.5], [69, 2.5, 0.5],
      [70, 3.0, 0.5], [67, 3.5, 0.5], [69, 4.0, 0.5], [65, 4.5, 0.5], [67, 5.0, 2.4]
    ],
    [
      [72, 0.0, 1.5], [70, 1.5, 0.5], [69, 2.0, 0.5], [67, 2.5, 0.5],
      [69, 3.0, 0.5], [65, 3.5, 0.5], [67, 4.0, 0.5], [64, 4.5, 0.5], [65, 5.0, 2.4]
    ],
    [
      [67, 0.0, 1.5], [65, 1.5, 0.5], [64, 2.0, 0.5], [62, 2.5, 0.5],
      [64, 3.0, 0.5], [60, 3.5, 0.5], [62, 4.0, 0.5], [59, 4.5, 0.5], [60, 5.0, 2.4]
    ]
  ];

  const UNA_MATTINA_EVENTS = [];
  const unaChordSeq = ["Dm", "Bb", "F", "C", "Dm", "Bb", "F", "C", "Dm", "Bb"];

  unaChordSeq.forEach((ch, barIdx) => {
    const barStart = barIdx * 8 * UNA_STEP;

    const lhNotes = LH[ch];
    lhNotes.forEach((m, stepIdx) => {
      UNA_MATTINA_EVENTS.push({
        midi: m,
        t: barStart + stepIdx * UNA_STEP,
        dur: UNA_STEP * 0.92,
        vel: 0.56,
        highlight: false
      });
    });

    if (barIdx >= 2) {
      const rhPattern = UNA_RH_BARS[(barIdx - 2) % 4];
      rhPattern.forEach(([m, pos, len]) => {
        UNA_MATTINA_EVENTS.push({
          midi: m,
          t: barStart + pos * UNA_STEP,
          dur: len * UNA_STEP,
          vel: 0.86,
          highlight: true
        });
      });

      if (barIdx >= 6) {
        rhPattern.forEach(([m, pos, len]) => {
          const inner = m - 3 >= 48 ? m - 3 : m - 4;
          UNA_MATTINA_EVENTS.push({
            midi: inner,
            t: barStart + pos * UNA_STEP,
            dur: len * UNA_STEP * 0.9,
            vel: 0.46,
            highlight: false
          });
        });
      }
    }
  });

  function stopDemo() {
    demoRunning = false;
    if (demoTimer) { clearTimeout(demoTimer); demoTimer = null; }
    if (demoRaf) { cancelAnimationFrame(demoRaf); demoRaf = null; }
    if (demoBtn) demoBtn.classList.remove("pn-active");
    setTargets([]);
    if (progressBar) progressBar.style.width = "0%";
  }

  function startDemo() {
    const ctx = ensureAudio();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});

    if (demoRunning) {
      stopDemo();
      trackInfo.textContent = "未导入曲目（支持 MIDI / MP3 / 文本音符）";
      return;
    }

    stopPlayback();
    ensureAudio();

    demoRunning = true;
    demoBtn.classList.add("pn-active");
    trackInfo.textContent = "正在弹奏：Una Mattina（点击 Una Mattina 可停止）";

    if (currentPresetIdx !== 3) {
      currentPresetIdx = 3;
      renderPresets();
      renderKeyboard();
    }

    let loopStart = performance.now() / 1000;
    const fired = new Set();
    const soundingTimers = new Set();

    function clearSounding() {
      soundingTimers.forEach(t => clearTimeout(t));
      soundingTimers.clear();
      allVoices.forEach((v) => {
        try { v.stop(true); } catch (e) {}
      });
      allVoices.clear();
      sustainedVoices.clear();
    }

    function loop() {
      if (!demoRunning) return;

      const now = (performance.now() / 1000) - loopStart;

      if (now >= UNA_TOTAL_DUR) {
        loopStart = performance.now() / 1000;
        fired.clear();
        clearSounding();
        demoRaf = requestAnimationFrame(loop);
        return;
      }

      const targets = [];

      UNA_MATTINA_EVENTS.forEach((ev, idx) => {
        if (ev.highlight && now >= ev.t - 0.07 && now <= ev.t + Math.max(0.2, ev.dur)) {
          if (!targets.includes(ev.midi)) targets.push(ev.midi);
        }

        if (!fired.has(idx) && now >= ev.t) {
          fired.add(idx);
          playNoteRaw(ev.midi, ev.vel);

          const holdMs = Math.max(110, (ev.dur + 0.32) * 1000);
          const tm = setTimeout(() => {
            soundingTimers.delete(tm);
            const v = allVoices.get(ev.midi);
            if (v) {
              v.stop(false);
              allVoices.delete(ev.midi);
            }
          }, holdMs);
          soundingTimers.add(tm);
        }
      });

      setTargets(targets.slice(0, 4));
      if (progressBar) {
        progressBar.style.width = `${Math.min(100, (now / UNA_TOTAL_DUR) * 100)}%`;
      }

      demoRaf = requestAnimationFrame(loop);
    }

    demoRaf = requestAnimationFrame(loop);
  }

  demoBtn.addEventListener("click", startDemo);

  // ==================== AI 输出自动弹出 ====================
  let wasGenerating = false;
  function isGenerating() {
    if (document.body.dataset.generating === "true") return true;
    const stopBtn = document.querySelector("#mes_stop");
    if (stopBtn && getComputedStyle(stopBtn).display !== "none") {
      const rect = stopBtn.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return true;
    }
    return false;
  }

  function checkGenerationState() {
    const gen = isGenerating();
    if (gen && !wasGenerating) {
      setCollapsed(false);
      fab.classList.add("pn-pulse");
    }
    if (!gen && wasGenerating) {
      setCollapsed(true);
      fab.classList.remove("pn-pulse");
      stopDemo();
      if (trackMode !== "midi" || !trackPlaying) {
        if (trackMode !== "none") stopPlayback();
      }
    }
    wasGenerating = gen;
  }

  const obs = new MutationObserver(() => checkGenerationState());
  obs.observe(document.body, {
    attributes: true,
    attributeFilter: ["data-generating", "class"],
    childList: true,
    subtree: true
  });

  root.addEventListener("pointerdown", e => e.stopPropagation());
  root.addEventListener("click", e => e.stopPropagation());

  checkGenerationState();
})();
