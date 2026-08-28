class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!muted && !this.ctx) {
      this.init();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private init() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    } catch {
      // Ignore audio init errors
    }
  }

  public playTone(value: number, minVal: number = 10, maxVal: number = 100, durationMs: number = 25) {
    if (this.isMuted) return;

    try {
      if (!this.ctx) {
        this.init();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (!this.ctx) return;

      const norm = Math.max(0, Math.min(1, (value - minVal) / Math.max(1, maxVal - minVal)));
      // Map to 220Hz (A3) to 880Hz (A5)
      const freq = 220 + norm * 660;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + durationMs / 1000);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + durationMs / 1000);
    } catch {
      // Audio error safe ignore
    }
  }
}

export const sound = new SoundSynthesizer();
