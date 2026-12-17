/**
 * Procedural Web Audio API ambient wedding soundscape (tanpura drone + gentle chimes).
 * Plays only when the user explicitly toggles audio consent.
 */
class AmbientWeddingAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];
    this.chimeTimer = null;
    this.isPlaying = false;
  }

  start() {
    if (this.isPlaying) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 1.8);
    this.masterGain.connect(this.ctx.destination);

    // Warm Indian tanpura-inspired harmonic drone (C3, G3, C4, E4 soft shimmer)
    const freqs = [130.81, 196.0, 261.63, 329.63];
    this.oscillators = freqs.map((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const oscGain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, this.ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, this.ctx.currentTime);

      oscGain.gain.setValueAtTime(idx === 0 ? 0.45 : 0.2, this.ctx.currentTime);

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start();
      return osc;
    });

    // Occasional soft temple bell chime
    const chimeNotes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    this.chimeTimer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const note = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 3.3);
    }, 4200);

    this.isPlaying = true;
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.chimeTimer) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }

    const oldOscs = this.oscillators;
    this.oscillators = [];
    window.setTimeout(() => {
      for (const osc of oldOscs) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      }
    }, 550);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const ambientAudio = new AmbientWeddingAudio();
