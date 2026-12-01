/**
 * Romantic Instrumental Background Music Engine
 * ---------------------------------------------------------------------------
 * 1. If `weddingConfig.music.audioUrl` is provided, plays that MP3/audio file
 *    with smooth fade-in / fade-out.
 * 2. Otherwise, synthesizes a warm, gentle, romantic harp + celesta + ambient
 *    pad instrumental waltz/ballad using the Web Audio API (zero external
 *    network failures, instant playback after explicit user interaction).
 */

class RomanticMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.schedulerTimer = null;
    this.audioEl = null;
    this.isPlaying = false;
    this.step = 0;

    // Gentle romantic progression in F Major / D Minor (Fmaj7 -> Dm9 -> Bbmaj7 -> Csus4/C)
    this.chords = [
      [174.61, 220.0, 261.63, 329.63, 440.0, 523.25], // Fmaj7
      [146.83, 220.0, 261.63, 329.63, 440.0, 587.33], // Dm9
      [116.54, 174.61, 220.0, 293.66, 349.23, 440.0], // Bbmaj7
      [130.81, 196.0, 261.63, 329.63, 392.0, 523.25], // C6
    ];

    // Delicate arpeggio index pattern across 8 eighth-notes per bar
    this.arpPattern = [0, 2, 3, 4, 5, 4, 3, 2];
  }

  start(customAudioUrl = '') {
    if (this.isPlaying) return;

    if (customAudioUrl && customAudioUrl.trim().length > 0) {
      this._startAudioElement(customAudioUrl);
      this.isPlaying = true;
      return;
    }

    this._startWebAudioSynth();
    this.isPlaying = true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);
    }
  }

  toggle(customAudioUrl = '') {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start(customAudioUrl);
      return true;
    }
  }

  _startAudioElement(url) {
    if (!this.audioEl || this.audioEl.dataset.src !== url) {
      this.audioEl = new Audio(url);
      this.audioEl.dataset.src = url;
      this.audioEl.loop = true;
      this.audioEl.volume = 0.45;
    }
    this.audioEl.play().catch(() => {
      // Fallback gracefully to Web Audio synth if custom audio file is missing
      this._startWebAudioSynth();
    });
  }

  _startWebAudioSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!this.ctx) {
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Warm lowpass filter to keep tones velvety and harp-like
      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.setValueAtTime(1650, this.ctx.currentTime);
      this.warmFilter.Q.setValueAtTime(0.6, this.ctx.currentTime);

      this.warmFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.linearRampToValueAtTime(0.28, now + 1.1);

    this.step = 0;
    this._tick();
    this.schedulerTimer = setInterval(() => this._tick(), 460);
  }

  _tick() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const chordIndex = Math.floor(this.step / 8) % this.chords.length;
    const beatInBar = this.step % 8;
    const chord = this.chords[chordIndex];

    // Warm string-like pad on beat 0 of each bar
    if (beatInBar === 0) {
      this._playPad(chord[0], now, 3.6, 0.11);
      this._playPad(chord[2], now, 3.4, 0.07);
    }

    // Gentle plucked harp/piano arpeggio note
    const noteFreq = chord[this.arpPattern[beatInBar]];
    this._playHarpNote(noteFreq, now, 2.2, 0.14);

    // Subtle high bell shimmer on beat 4
    if (beatInBar === 4) {
      this._playHarpNote(chord[5] * 2, now + 0.05, 1.8, 0.045);
    }

    this.step += 1;
  }

  _playHarpNote(freq, startTime, duration, peakGain) {
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 2, startTime);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.18, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(noteGain);
    subOsc.connect(subGain);
    subGain.connect(noteGain);
    noteGain.connect(this.warmFilter);

    osc.start(startTime);
    subOsc.start(startTime);
    osc.stop(startTime + duration + 0.05);
    subOsc.stop(startTime + duration + 0.05);
  }

  _playPad(freq, startTime, duration, peakGain) {
    const osc = this.ctx.createOscillator();
    const padGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.85);
    padGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(padGain);
    padGain.connect(this.warmFilter);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }
}

export const musicEngine = new RomanticMusicEngine();
