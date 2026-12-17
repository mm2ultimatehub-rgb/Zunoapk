class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private oscs: OscillatorNode[] = [];
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;

  start(freqs: [number, number, number]) {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.stop();
    try {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.value = 620;
      filter.Q.value = 0.7;

      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.6);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(idx === 1 ? 4 : idx === 2 ? -4 : 0, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
      });

      this.ctx = ctx;
      this.oscs = oscs;
      this.masterGain = masterGain;
      this.filter = filter;
    } catch {
      // Ignore Web Audio restrictions in headless/restricted browsers
    }
  }

  updateEqTone(bassGainDb: number, trebleGainDb: number) {
    if (!this.ctx || !this.filter) return;
    const targetFreq = Math.max(240, Math.min(2200, 620 + trebleGainDb * 85 - bassGainDb * 20));
    this.filter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.08);
  }

  stop() {
    if (this.masterGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
      } catch {
        // Ignore teardown race
      }
    }
    const oldOscs = this.oscs;
    const oldCtx = this.ctx;
    this.oscs = [];
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;

    setTimeout(() => {
      oldOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      });
      if (oldCtx && oldCtx.state !== 'closed') {
        oldCtx.close().catch(() => {});
      }
    }, 180);
  }
}

export const ambientAudio = new AmbientAudioEngine();
