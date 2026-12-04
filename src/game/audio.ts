class ArenaAudio {
  private ctx: AudioContext | null = null;
  private muted = false;
  private volume = 0.65;

  setConfig(muted: boolean, volume: number) {
    this.muted = muted;
    this.volume = Math.max(0, Math.min(1, volume));
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted || this.volume <= 0.01) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    gainPeak: number,
    delay = 0
  ) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    const amp = gainPeak * this.volume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playNoise(duration: number, filterFreq: number, gainPeak: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.value = gainPeak * this.volume;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  }

  playSwing(heavy = false) {
    this.playNoise(heavy ? 0.18 : 0.11, heavy ? 420 : 880, heavy ? 0.28 : 0.18);
    this.playTone(heavy ? 180 : 280, heavy ? 75 : 120, heavy ? 0.16 : 0.09, 'triangle', 0.12);
  }

  playHit(heavy = false) {
    this.playNoise(heavy ? 0.2 : 0.12, heavy ? 300 : 520, heavy ? 0.42 : 0.3);
    this.playTone(heavy ? 130 : 170, 42, heavy ? 0.22 : 0.14, 'sawtooth', heavy ? 0.28 : 0.2);
  }

  playParry() {
    this.playTone(1320, 980, 0.24, 'sine', 0.26);
    this.playTone(1980, 1480, 0.2, 'triangle', 0.16, 0.01);
    this.playNoise(0.08, 2400, 0.2);
  }

  playDodge() {
    this.playNoise(0.11, 640, 0.12);
  }

  playShove() {
    this.playTone(115, 55, 0.14, 'sine', 0.24);
    this.playNoise(0.09, 260, 0.2);
  }

  playFinisher() {
    this.playTone(220, 55, 0.42, 'sawtooth', 0.32);
    this.playTone(880, 440, 0.35, 'triangle', 0.22, 0.03);
    this.playNoise(0.28, 700, 0.35);
  }

  playOutcome(victory: boolean) {
    if (victory) {
      this.playTone(392, 392, 0.18, 'triangle', 0.18, 0);
      this.playTone(493.88, 493.88, 0.18, 'triangle', 0.18, 0.12);
      this.playTone(587.33, 587.33, 0.36, 'triangle', 0.2, 0.24);
    } else {
      this.playTone(293.66, 261.63, 0.24, 'sawtooth', 0.14, 0);
      this.playTone(220, 174.61, 0.4, 'sawtooth', 0.15, 0.18);
    }
  }
}

export const arenaAudio = new ArenaAudio();
