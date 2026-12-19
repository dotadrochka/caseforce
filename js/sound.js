'use strict';
const SoundFX = (function () {
  const KEY = 'caseforce_sound_enabled';
  let ctx = null, master = null, reverb = null, enabled = true, lastTick = 0;
  try { const s = window.localStorage.getItem(KEY); if (s !== null) enabled = s !== '0' && s !== 'false'; } catch (e) {}
  function ensure() {
    if (!enabled) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.22; master.connect(ctx.destination); }
      if (ctx.state === 'suspended') { const p = ctx.resume(); if (p && p.catch) p.catch(function () {}); }
      return ctx;
    } catch (e) { return null; }
  }
  function persist() { try { window.localStorage.setItem(KEY, enabled ? '1' : '0'); } catch (e) {} }
  function tone(freq, dur, type, gain, delay, slideTo, bus) {
    const c = ensure(); if (!c || !master) return;
    try {
      const t0 = c.currentTime + (delay || 0), osc = c.createOscillator(), g = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain || 0.1), t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(bus || master); osc.start(t0); osc.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  function noise(dur, gain, freq, q, delay, type) {
    const c = ensure(); if (!c || !master) return;
    try {
      const t0 = c.currentTime + (delay || 0), len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = c.createBufferSource(), filter = c.createBiquadFilter(), g = c.createGain();
      src.buffer = buf;
      filter.type = type || 'bandpass'; filter.frequency.value = freq || 1200; filter.Q.value = q || 1;
      g.gain.setValueAtTime(gain || 0.05, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter); filter.connect(g); g.connect(master); src.start(t0);
    } catch (e) {}
  }
  function getReverb(c) {
    if (reverb) return reverb;
    try {
      const len = Math.floor(c.sampleRate * 1.6), impulse = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      reverb = c.createConvolver(); reverb.buffer = impulse;
      const wet = c.createGain(); wet.gain.value = 0.32;
      reverb.connect(wet); wet.connect(master);
      return reverb;
    } catch (e) { reverb = null; return null; }
  }
  function notes(list, dur, type, gain, step, delay, bus) {
    list.forEach(function (f, i) { tone(f, dur, type, gain, (delay || 0) + i * step, null, bus); });
  }
  function tick(progress) {
    if (!enabled) return;
    const now = performance.now();
    if (now - lastTick < 18) return;
    lastTick = now;
    const p = Math.max(0, Math.min(1, Number(progress) || 0)), vol = 1 - 0.72 * p;
    noise(0.022, 0.05 * vol, 1900, 2.2);
    tone(520, 0.018, 'triangle', 0.03 * vol, 0, 360);
  }
  function open() {
    if (!enabled) return;
    tone(150, 0.22, 'sine', 0.16, 0, 62);
    noise(0.08, 0.09, 420, 1.4, 0.01, 'lowpass');
    noise(0.035, 0.06, 2600, 3, 0.09);
    tone(880, 0.05, 'square', 0.03, 0.1, 620);
  }
  function dropCommon() { if (enabled) notes([523.25, 659.25, 783.99], 0.22, 'triangle', 0.085, 0.065); }
  function dropRare() {
    if (!enabled) return;
    const c = ensure(); if (!c) return;
    [659.25, 830.61, 987.77, 1318.5].forEach(function (f, i) { tone(f, 0.34, 'sawtooth', 0.05, i * 0.055); tone(f, 0.34, 'triangle', 0.07, i * 0.055); });
    tone(1760, 0.55, 'sine', 0.05, 0.24);
    const rev = getReverb(c);
    if (rev) tone(987.77, 0.4, 'triangle', 0.06, 0.12, null, rev);
  }
  function dropKnife() {
    if (!enabled) return;
    const c = ensure(); if (!c) return;
    const rev = getReverb(c);
    [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
      tone(f, 0.42, 'triangle', 0.1, i * 0.085);
      tone(f, 0.42, 'sine', 0.05, i * 0.085);
      if (rev) { tone(f, 0.5, 'triangle', 0.075, i * 0.085, null, rev); tone(f * 2, 0.4, 'sine', 0.03, i * 0.085 + 0.02, null, rev); }
    });
    tone(1568, 0.9, 'triangle', 0.09, 0.55);
    if (rev) tone(1568, 0.9, 'sine', 0.06, 0.55, null, rev);
    noise(0.35, 0.035, 6200, 0.8, 0.5, 'highpass');
  }
  function upgradeWin() {
    if (!enabled) return;
    const c = ensure(); if (!c) return;
    tone(280, 0.32, 'sawtooth', 0.035, 0, 1400);
    tone(560, 0.3, 'sine', 0.05, 0, 2100);
    noise(0.16, 0.06, 300, 1.2, 0.22, 'lowpass');
    notes([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.3, 'triangle', 0.095, 0.06, 0.24);
    tone(1046.5, 0.85, 'sine', 0.07, 0.5);
    const rev = getReverb(c);
    if (rev) tone(1318.5, 0.7, 'triangle', 0.06, 0.48, null, rev);
  }
  function upgradeLose() {
    if (!enabled) return;
    tone(190, 0.55, 'sawtooth', 0.08, 0, 62);
    tone(96, 0.7, 'sine', 0.14, 0.03, 42);
    noise(0.12, 0.06, 240, 1, 0, 'lowpass');
  }
  function click() {
    if (!enabled) return;
    noise(0.014, 0.028, 2400, 1.8);
    tone(680, 0.022, 'triangle', 0.028, 0, 520);
  }
  function cash() {
    if (!enabled) return;
    tone(987.77, 0.09, 'triangle', 0.075);
    tone(1318.5, 0.14, 'triangle', 0.07, 0.07);
    tone(1567.98, 0.22, 'sine', 0.055, 0.13);
    noise(0.05, 0.025, 5200, 2, 0.01, 'highpass');
  }
  function unlock() { ensure(); }
  function isEnabled() { return enabled; }
  function setEnabled(value) {
    enabled = !!value;
    persist();
    if (master && ctx) { try { master.gain.setTargetAtTime(enabled ? 0.22 : 0, ctx.currentTime, 0.02); } catch (e) {} }
    return enabled;
  }
  function toggleMute() { return setEnabled(!enabled); }
  return {
    unlock: unlock, tick: tick, open: open, dropCommon: dropCommon, dropRare: dropRare, dropKnife: dropKnife,
    upgradeWin: upgradeWin, upgradeLose: upgradeLose, click: click, cash: cash, toggleMute: toggleMute, isEnabled: isEnabled, setEnabled: setEnabled
  };
})();
(function () {
  if (typeof document === 'undefined' || !document.addEventListener) return;
  function unlock() { SoundFX.unlock(); }
  document.addEventListener('pointerdown', unlock, { once: true, passive: true });
  document.addEventListener('keydown', unlock, { once: true });
})();
