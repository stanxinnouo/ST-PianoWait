(() => {
  const ROOT_ID = "st-piano-root";
  const STYLE_ID = "st-piano-style";
  if (document.getElementById(ROOT_ID)) return;

  const APPLE_SVG = `
    <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
      <path d="M32 18 C26 10 10 11 8 28 C6 44 18 56 32 58 C46 56 58 44 56 28 C54 11 38 10 32 18 Z"
            fill="rgba(232, 248, 240, 0.72)"
            stroke="#367364"
            stroke-width="2.6"
            stroke-linejoin="round"/>
      <path d="M32 20 C27 13 13 14 11.5 28.5 C10 42.5 20 52.5 32 54.5 C44 52.5 54 42.5 52.5 28.5 C51 14 37 13 32 20 Z"
            fill="none"
            stroke="rgba(255,255,255,0.95)"
            stroke-width="1.8"
            stroke-linejoin="round"/>
      <path d="M32 18 C31.4 12 33 7 36.4 4"
            fill="none"
            stroke="#4C7D5D"
            stroke-width="2.8"
            stroke-linecap="round"/>
      <path d="M35 11 C41 3.6 51 4.2 54.6 8.2 C48.8 14.8 40.6 15.2 35 11 Z"
            fill="#9FD6B6"
            stroke="#367364"
            stroke-width="1.8"
            stroke-linejoin="round"/>
      <path d="M37.4 10.8 C42 9.6 47 9.4 51.4 9"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="1"
            stroke-linecap="round"/>
      <path d="M15.5 27 C17.2 20.5 22 17.4 26.8 17.2"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="2.4"
            stroke-linecap="round"/>
      <circle cx="14" cy="35" r="1.4" fill="#FFFFFF" opacity="0.92"/>
    </svg>
  `;

  const CSS = `
#${ROOT_ID} {
  --pn-bg: rgba(250, 252, 251, 0.96);
  --pn-border: rgba(54, 115, 100, 0.24);
  --pn-ink: #263F37;
  --pn-soft: #58746B;
  --pn-accent: #367364;
  --pn-key-w: #FAFCFB;
  --pn-key-w-active: #DDF1E8;
  --pn-key-b: #243832;
  --pn-key-b-active: #3C665A;
  font-family: "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, sans-serif;
  position: fixed;
  right: 10px;
  bottom: 64px;
  z-index: 9998;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}

#${ROOT_ID} * { box-sizing: border-box; }

/* ===== 悬浮按钮：空心线条青苹果 ===== */
#${ROOT_ID} .pn-fab {
  pointer-events: auto;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 24%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.25) 46%, rgba(214,240,227,0.58) 100%);
  border: 1px solid rgba(54, 115, 100, 0.26);
  box-shadow:
    inset 0 1.5px 1px rgba(255,255,255,0.98),
    inset 0 -2px 3px rgba(54,115,100,0.16),
    0 4px 12px rgba(24,34,31,0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform .16s ease, box-shadow .16s ease;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

#${ROOT_ID} .pn-fab svg {
  display: block;
  filter: drop-shadow(0 1px 1px rgba(255,255,255,0.85));
  pointer-events: none;
}

#${ROOT_ID} .pn-fab:active {
  transform: scale(0.91);
}

/* AI 生成时：青苹果轻轻左右摇晃 */
#${ROOT_ID} .pn-fab.pn-pulse svg {
  animation: pnAppleWiggle 1.25s ease-in-out infinite;
}

#${ROOT_ID} .pn-fab.pn-pulse {
  box-shadow:
    inset 0 1.5px 1px rgba(255,255,255,0.98),
    inset 0 -2px 3px rgba(54,115,100,0.18),
    0 5px 15px rgba(24,34,31,0.16),
    0 0 0 5px rgba(121, 184, 156, 0.18);
}

@keyframes pnAppleWiggle {
  0%, 100% { transform: rotate(-5deg) scale(1); }
  50% { transform: rotate(6deg) scale(1.06); }
}

#${ROOT_ID} .pn-panel {
  pointer-events: auto;
  position: absolute;
  right: 0;
  bottom: 56px;
  width: min(376px, calc(100vw - 16px));
  background:
    linear-gradient(180deg, rgba(255,255,255,0.72), rgba(255,255,255,0) 42px),
    var(--pn-bg);
  border: 1px solid var(--pn-border);
  border-radius: 16px;
  box-shadow:
    inset 0 0 0 2px rgba(255,255,255,0.6),
    0 10px 28px rgba(20, 38, 32, 0.16);
  padding: 8px 9px 9px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transform-origin: right bottom;
  transition: opacity .22s ease, transform .22s ease;
}

#${ROOT_ID}.pn-collapsed .pn-panel {
  opacity: 0;
  transform: translateY(10px) scale(0.94);
  pointer-events: none;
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

#${ROOT_ID} .pn-title-apple {
  width: 18px;
  height: 18px;
  flex: 0 0 18px;
}

#${ROOT_ID} .pn-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--pn-ink);
  white-space: nowrap;
}

#${ROOT_ID} .pn-range {
  font-size: 10px;
  color: var(--pn-soft);
  font-weight: 600;
  margin-left: 2px;
}

#${ROOT_ID} .pn-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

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
  box-shadow: inset 0 1px 1px rgba(255,255,255,0.92);
}

#${ROOT_ID} .pn-btn:active,
#${ROOT_ID} .pn-btn.pn-active {
  background: #D8EDE4;
  border-color: var(--pn-accent);
  color: #1E4F43;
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
  height: 112px;
  border-radius: 8px;
  background: #20332E;
  padding: 3px;
  overflow: hidden;
  touch-action: none;
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.35);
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
  transition: background-color .04s linear, transform .04s linear;
}

#${ROOT_ID} .pn-key-w {
  background: linear-gradient(180deg, #FFFFFF 0%, #F2F8F5 88%, #DCEBE4 100%);
  border: 1px solid #B9D0C7;
  border-top: 0;
  box-shadow: inset 0 -2px 3px rgba(36, 69, 58, 0.18);
  z-index: 1;
}

#${ROOT_ID} .pn-key-w.pn-down {
  background: linear-gradient(180deg, #E2F4EC 0%, #C8E7DA 100%);
  transform: translateY(1px);
}

#${ROOT_ID} .pn-key-b {
  background: linear-gradient(180deg, #324A43 0%, #1B2B27 100%);
  border: 1px solid #121E1A;
  border-top: 0;
  height: 62% !important;
  border-radius: 0 0 4px 4px;
  box-shadow: inset 0 -2px 2px rgba(255,255,255,0.12), 0 2px 3px rgba(0,0,0,0.32);
  z-index: 2;
}

#${ROOT_ID} .pn-key-b.pn-down {
  background: linear-gradient(180deg, #487B6C 0%, #2E554B 100%);
  transform: translateY(1px);
}

#${ROOT_ID} .pn-key-label {
  position: absolute;
  left: 50%;
  bottom: 4px;
  transform: translateX(-50%);
  font-size: 8px;
  color: rgba(38, 63, 55, 0.52);
  pointer-events: none;
  white-space: nowrap;
}

#${ROOT_ID} .pn-bottom {
  margin-top: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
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
  min-width: 50px;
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
  #${ROOT_ID} .pn-keys-wrap { height: 104px; }
  #${ROOT_ID} .pn-panel { width: calc(100vw - 14px); }
}
`;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  // ===== Web Audio 钢琴合成引擎 =====
  let audioCtx = null;
  let masterGain = null;
  let convolver = null;
  let wetGain = null;
  let dryGain = null;
  let sustainOn = false;
  let volume = 0.72;

  const activeVoices = new Map();
  const sustainedVoices = new Set();
  const allVoices = new Map();

  function ensureAudio() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();

    masterGain = audioCtx.createGain();
    masterGain.gain.value = volume;

    convolver = audioCtx.createConvolver();
    const len = Math.floor(audioCtx.sampleRate * 1.35);
    const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = buf.getChannelData(c);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.8) * 0.34;
      }
    }
    convolver.buffer = buf;

    dryGain = audioCtx.createGain();
    dryGain.gain.value = 0.86;
    wetGain = audioCtx.createGain();
    wetGain.gain.value = 0.20;

    masterGain.connect(dryGain);
    dryGain.connect(audioCtx.destination);
    masterGain.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(audioCtx.destination);

    return audioCtx;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function playNoteRaw(midi, velocity = 0.85) {
    const ctx = ensureAudio();
    if (!ctx) return;

    if (activeVoices.has(midi)) {
      try { activeVoices.get(midi).stop(true); } catch (e) {}
      activeVoices.delete(midi);
    }
    sustainedVoices.delete(midi);

    const now = ctx.currentTime;
    const freq = midiToFreq(midi);

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(0.95 * velocity, now + 0.006);

    const decay = Math.max(0.85, 3.8 - (midi - 21) * 0.032);
    voiceGain.gain.exponentialRampToValueAtTime(0.28 * velocity, now + decay * 0.36);
    voiceGain.gain.exponentialRampToValueAtTime(0.08 * velocity, now + decay);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(7500, Math.max(1200, freq * 9.5)), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(700, freq * 3.2), now + decay * 0.7);
    filter.Q.value = 0.6;

    const oscs = [];
    const partials = [
      { mult: 1, type: "triangle", gain: 0.62, detune: 0 },
      { mult: 2, type: "sine", gain: 0.26, detune: 1.5 },
      { mult: 3, type: "sine", gain: 0.14, detune: -1.5 },
      { mult: 4, type: "sine", gain: 0.08, detune: 2 },
      { mult: 5, type: "sine", gain: 0.04, detune: -2 }
    ];

    partials.forEach(p => {
      if (freq * p.mult > 16000) return;
      const osc = ctx.createOscillator();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, now);
      osc.detune.setValueAtTime(p.detune, now);
      const g = ctx.createGain();
      g.gain.value = p.gain;
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      oscs.push(osc);
    });

    const noiseLen = Math.floor(ctx.sampleRate * 0.018);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / noiseLen);
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08 * velocity, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
    noiseSrc.connect(noiseGain);
    noiseGain.connect(filter);

    filter.connect(voiceGain);
    voiceGain.connect(masterGain);
    noiseSrc.start(now);

    let stopped = false;
    const stop = (immediate = false) => {
      if (stopped) return;
      stopped = true;
      const t = ctx.currentTime;
      const rel = immediate ? 0.04 : (sustainOn ? 0.45 : 0.28);
      try {
        voiceGain.gain.cancelScheduledValues(t);
        voiceGain.gain.setValueAtTime(Math.max(0.0001, voiceGain.gain.value), t);
        voiceGain.gain.exponentialRampToValueAtTime(0.0001, t + rel);
      } catch (e) {}
      setTimeout(() => {
        oscs.forEach(o => { try { o.stop(); } catch (e) {} });
        try { noiseSrc.stop(); } catch (e) {}
        try { voiceGain.disconnect(); filter.disconnect(); } catch (e) {}
      }, rel * 1000 + 80);
    };

    const voice = { stop };
    activeVoices.set(midi, voice);
    return voice;
  }

  function playNote(midi, velocity = 0.85) {
    if (allVoices.has(midi)) {
      try { allVoices.get(midi).stop(true); } catch (e) {}
      allVoices.delete(midi);
    }
    const v = playNoteRaw(midi, velocity);
    if (v) allVoices.set(midi, v);
    return v;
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
      if (v) {
        v.stop(false);
        allVoices.delete(midi);
      }
    });
    sustainedVoices.clear();
  }

  // ===== 完整 88 键 A0(21) ~ C8(108) =====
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

  function midiName(m) {
    return NOTE_NAMES[m % 12] + (Math.floor(m / 12) - 1);
  }

  function buildRoot() {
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
            <button class="pn-btn" id="pn-demo-btn" title="自动弹一段">▶ 小曲</button>
            <button class="pn-btn" id="pn-close-btn" title="收起">×</button>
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
            <input type="range" id="pn-vol-range" min="0" max="1" step="0.01" value="0.72">
          </div>
          <button class="pn-pedal" id="pn-pedal-btn">延音</button>
        </div>
      </div>
      <div class="pn-fab" id="pn-fab" title="打开小钢琴">${APPLE_SVG}</div>
    `;
    document.body.appendChild(root);
    return root;
  }

  injectStyle();
  const root = buildRoot();
  const fab = root.querySelector("#pn-fab");
  const keysWrap = root.querySelector("#pn-keys-wrap");
  const keysBox = root.querySelector("#pn-keys");
  const rangeLabel = root.querySelector("#pn-range-label");
  const presetsBox = root.querySelector("#pn-presets");
  const volRange = root.querySelector("#pn-vol-range");
  const pedalBtn = root.querySelector("#pn-pedal-btn");
  const demoBtn = root.querySelector("#pn-demo-btn");

  function setCollapsed(collapsed) {
    root.classList.toggle("pn-collapsed", collapsed);
  }

  fab.addEventListener("click", () => {
    ensureAudio();
    setCollapsed(!root.classList.contains("pn-collapsed"));
  });
  root.querySelector("#pn-close-btn").addEventListener("click", () => setCollapsed(true));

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

  let keyElems = [];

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
  }

  renderPresets();
  renderKeyboard();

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
    playNote(midi, 0.86);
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
    playNote(midi, 0.82);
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
    e.preventDefault();
    e.stopPropagation();
    ensureAudio();
    try { keysWrap.setPointerCapture(e.pointerId); } catch (err) {}
    pointerDownAt(e.pointerId, e.clientX, e.clientY);
  });

  keysWrap.addEventListener("pointermove", (e) => {
    if (!pointerMap.has(e.pointerId)) return;
    e.preventDefault();
    pointerMoveAt(e.pointerId, e.clientX, e.clientY);
  });

  keysWrap.addEventListener("pointerup", (e) => {
    e.preventDefault();
    pointerUp(e.pointerId);
  });
  keysWrap.addEventListener("pointercancel", (e) => {
    pointerUp(e.pointerId);
  });

  let demoTimer = null;
  let demoRunning = false;

  function stopDemo() {
    demoRunning = false;
    demoBtn.textContent = "▶ 小曲";
    if (demoTimer) {
      clearTimeout(demoTimer);
      demoTimer = null;
    }
    allVoices.forEach((v, midi) => {
      try { v.stop(true); } catch (e) {}
      setKeyVisual(midi, false);
    });
    allVoices.clear();
    sustainedVoices.clear();
  }

  const DEMO_MELODY = [
    60, 60, 67, 67, 69, 69, 67,
    65, 65, 64, 64, 62, 62, 60,
    60, 64, 67, 72, 71, 69, 67,
    65, 64, 62, 60, 62, 64, 67, 65, 64
  ];

  function startDemo() {
    ensureAudio();
    if (demoRunning) {
      stopDemo();
      return;
    }
    demoRunning = true;
    demoBtn.textContent = "■ 停止";
    let i = 0;
    const step = 330;

    function tick() {
      if (!demoRunning) return;
      const m = DEMO_MELODY[i % DEMO_MELODY.length];
      i++;
      const v = playNote(m, 0.72);
      setKeyVisual(m, true);
      setTimeout(() => setKeyVisual(m, false), 190);

      if (i % 7 === 1) {
        const bass = m - 12;
        if (bass >= 21) {
          playNote(bass, 0.46);
          setTimeout(() => {
            const bv = allVoices.get(bass);
            if (bv) { bv.stop(false); allVoices.delete(bass); }
          }, 700);
        }
      }
      setTimeout(() => {
        if (v) {
          const cur = allVoices.get(m);
          if (cur === v) {
            v.stop(false);
            allVoices.delete(m);
          }
        }
      }, 280);
      demoTimer = setTimeout(tick, step);
    }
    tick();
  }

  demoBtn.addEventListener("click", startDemo);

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
    }
    wasGenerating = gen;
  }

  const obs = new MutationObserver(() => {
    checkGenerationState();
  });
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
