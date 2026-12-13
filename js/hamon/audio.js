class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone(freq, endFreq, dur, type = 'sine', vol = 0.14, delay = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const pitchVar = 1 + (Math.random() - 0.5) * 0.12;
    osc.type = type;
    osc.frequency.setValueAtTime(freq * pitchVar, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq * pitchVar), t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  noise(dur, vol = 0.08, lp = 900) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = lp;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(filter).connect(g).connect(this.ctx.destination);
    src.start();
  }

  step() { this.noise(0.055, 0.035, 520); }
  jump() { this.tone(190, 420, 0.13, 'triangle', 0.1); }
  land() { this.noise(0.09, 0.08, 360); this.tone(110, 52, 0.1, 'sine', 0.1); }
  swing(step = 1) {
    const k = 1 + (step - 1) * 0.14;
    this.noise(0.11, 0.07, 1400 * k);
    this.tone(360 * k, 140 * k, 0.11, 'triangle', 0.085);
  }
  hit(heavy) {
    this.noise(heavy ? 0.22 : 0.12, heavy ? 0.18 : 0.11, heavy ? 1200 : 850);
    this.tone(heavy ? 180 : 240, 48, heavy ? 0.22 : 0.13, 'sawtooth', heavy ? 0.18 : 0.12);
  }
  hamonBurst() { this.tone(440, 880, 0.24, 'triangle', 0.14); this.tone(660, 1320, 0.22, 'sine', 0.1, 0.04); }
  freeze() { this.tone(920, 320, 0.22, 'sine', 0.11); this.noise(0.18, 0.08, 2400); }
  laser() { this.tone(760, 180, 0.28, 'sawtooth', 0.14); this.tone(1140, 260, 0.26, 'square', 0.07); }
  answer(ok) {
    if (ok) { this.tone(523, 659, 0.1, 'triangle', 0.11); this.tone(659, 784, 0.14, 'triangle', 0.12, 0.08); }
    else { this.tone(240, 150, 0.18, 'sawtooth', 0.09); }
  }
  denied() { this.tone(170, 130, 0.1, 'square', 0.06); }
  dash() { this.noise(0.14, 0.1, 1600); this.tone(260, 520, 0.12, 'triangle', 0.09); }
  dodgeSuccess() { this.tone(620, 980, 0.12, 'sine', 0.11); }
  perfectDodge() {
    this.tone(740, 1180, 0.14, 'sine', 0.13);
    this.tone(1110, 1560, 0.16, 'triangle', 0.1, 0.04);
  }
  shieldUp() {
    this.tone(440, 660, 0.16, 'triangle', 0.1);
    this.tone(660, 880, 0.18, 'sine', 0.09, 0.05);
  }
  lockSwitch() { this.tone(480, 640, 0.06, 'triangle', 0.06); }
  charge() { this.tone(220, 560, 0.28, 'sine', 0.08); }
  lightHit(step = 1) {
    const k = 1 + (step - 1) * 0.12;
    this.noise(0.08, 0.08, 1100 * k);
    this.tone(300 * k, 110 * k, 0.08, 'triangle', 0.095);
  }
}

export const sfx = new SoundFX();
