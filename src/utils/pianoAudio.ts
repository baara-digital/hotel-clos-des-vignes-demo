/**
 * Pure Web Audio API Solo Felt Piano Synthesizer.
 * Generates a calm, soothing, looping solo piano piece with warm harmonic
 * decay and soft room resonance — zero external audio dependencies.
 */

interface PianoMeasure {
  leftArpeggio: [number, number, number, number];
  rightMelody: Array<{ beatOffset: number; freq: number; duration: number; velocity: number }>;
}

// Gentle, lyrical C major / A minor nocturnal solo piano progression (frequencies in Hz)
const PIANO_MEASURES: PianoMeasure[] = [
  {
    // Fmaj7
    leftArpeggio: [174.61, 220.0, 261.63, 329.63], // F3 - A3 - C4 - E4
    rightMelody: [
      { beatOffset: 0.0, freq: 523.25, duration: 2.4, velocity: 0.065 }, // C5
      { beatOffset: 1.5, freq: 659.25, duration: 2.0, velocity: 0.058 }, // E5
      { beatOffset: 3.0, freq: 587.33, duration: 1.8, velocity: 0.05 }, // D5
    ],
  },
  {
    // Em7
    leftArpeggio: [164.81, 196.0, 246.94, 293.66], // E3 - G3 - B3 - D4
    rightMelody: [
      { beatOffset: 0.0, freq: 493.88, duration: 2.8, velocity: 0.06 }, // B4
      { beatOffset: 2.0, freq: 392.0, duration: 2.2, velocity: 0.052 }, // G4
    ],
  },
  {
    // Dm9
    leftArpeggio: [146.83, 220.0, 261.63, 329.63], // D3 - A3 - C4 - E4
    rightMelody: [
      { beatOffset: 0.0, freq: 523.25, duration: 2.2, velocity: 0.062 }, // C5
      { beatOffset: 1.5, freq: 440.0, duration: 1.8, velocity: 0.055 }, // A4
      { beatOffset: 2.75, freq: 493.88, duration: 1.6, velocity: 0.048 }, // B4
    ],
  },
  {
    // Cmaj7
    leftArpeggio: [130.81, 196.0, 246.94, 329.63], // C3 - G3 - B3 - E4
    rightMelody: [
      { beatOffset: 0.0, freq: 523.25, duration: 3.4, velocity: 0.064 }, // C5
      { beatOffset: 2.5, freq: 392.0, duration: 2.0, velocity: 0.046 }, // G4
    ],
  },
  {
    // Fmaj7 (octave lift)
    leftArpeggio: [174.61, 261.63, 329.63, 349.23], // F3 - C4 - E4 - F4
    rightMelody: [
      { beatOffset: 0.0, freq: 659.25, duration: 2.4, velocity: 0.062 }, // E5
      { beatOffset: 1.5, freq: 698.46, duration: 2.0, velocity: 0.056 }, // F5
      { beatOffset: 3.0, freq: 659.25, duration: 1.8, velocity: 0.05 }, // E5
    ],
  },
  {
    // G6
    leftArpeggio: [196.0, 246.94, 293.66, 329.63], // G3 - B3 - D4 - E4
    rightMelody: [
      { beatOffset: 0.0, freq: 587.33, duration: 2.8, velocity: 0.062 }, // D5
      { beatOffset: 2.0, freq: 493.88, duration: 2.2, velocity: 0.05 }, // B4
    ],
  },
  {
    // Am9
    leftArpeggio: [110.0, 220.0, 261.63, 329.63], // A2 - A3 - C4 - E4
    rightMelody: [
      { beatOffset: 0.0, freq: 440.0, duration: 2.4, velocity: 0.06 }, // A4
      { beatOffset: 1.5, freq: 523.25, duration: 2.0, velocity: 0.055 }, // C5
      { beatOffset: 3.0, freq: 493.88, duration: 1.6, velocity: 0.048 }, // B4
    ],
  },
  {
    // Cmaj7 (resolving cadence)
    leftArpeggio: [130.81, 196.0, 261.63, 329.63], // C3 - G3 - C4 - E4
    rightMelody: [
      { beatOffset: 0.0, freq: 392.0, duration: 3.8, velocity: 0.058 }, // G4
    ],
  },
];

const BEAT_SECONDS = 0.72; // ~83 BPM gentle rubato feel

class SoloPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private roomBus: BiquadFilterNode | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private measureIndex = 0;

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.roomBus = this.ctx.createBiquadFilter();
    this.roomBus.type = 'lowpass';
    this.roomBus.frequency.value = 1850;
    this.roomBus.Q.value = 0.5;

    // Soft stereo-like room reflections for intimate acoustic piano warmth
    const delayLeft = this.ctx.createDelay(1.0);
    delayLeft.delayTime.value = 0.27;
    const delayRight = this.ctx.createDelay(1.0);
    delayRight.delayTime.value = 0.41;

    const fbLeft = this.ctx.createGain();
    fbLeft.gain.value = 0.24;
    const fbRight = this.ctx.createGain();
    fbRight.gain.value = 0.22;

    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.26;

    this.roomBus.connect(this.masterGain);
    this.roomBus.connect(delayLeft);
    this.roomBus.connect(delayRight);

    delayLeft.connect(fbLeft);
    fbLeft.connect(delayRight);
    delayRight.connect(fbRight);
    fbRight.connect(delayLeft);

    delayLeft.connect(wetGain);
    delayRight.connect(wetGain);
    wetGain.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
  }

  private playPianoKey(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.roomBus) return;

    const oscFundamental = this.ctx.createOscillator();
    const oscOvertone = this.ctx.createOscillator();
    const oscWarmth = this.ctx.createOscillator();

    const toneFilter = this.ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(Math.min(freq * 4.5, 2400), startTime);
    toneFilter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 380), startTime + duration * 0.75);

    const keyGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();
    const warmthGain = this.ctx.createGain();

    oscFundamental.type = 'sine';
    oscFundamental.frequency.setValueAtTime(freq, startTime);

    oscOvertone.type = 'triangle';
    oscOvertone.frequency.setValueAtTime(freq * 2, startTime);
    overtoneGain.gain.setValueAtTime(0.18, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.008, startTime + Math.min(duration * 0.45, 0.85));

    oscWarmth.type = 'sine';
    oscWarmth.frequency.setValueAtTime(freq * 3, startTime);
    warmthGain.gain.setValueAtTime(0.05, startTime);
    warmthGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

    // Gentle felt hammer attack & natural acoustic sustain decay
    keyGain.gain.setValueAtTime(0.0001, startTime);
    keyGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.02);
    keyGain.gain.exponentialRampToValueAtTime(peakGain * 0.48, startTime + 0.32);
    keyGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscFundamental.connect(toneFilter);
    oscOvertone.connect(overtoneGain);
    overtoneGain.connect(toneFilter);
    oscWarmth.connect(warmthGain);
    warmthGain.connect(toneFilter);

    toneFilter.connect(keyGain);
    keyGain.connect(this.roomBus);

    oscFundamental.start(startTime);
    oscOvertone.start(startTime);
    oscWarmth.start(startTime);

    const stopAt = startTime + duration + 0.08;
    oscFundamental.stop(stopAt);
    oscOvertone.stop(stopAt);
    oscWarmth.stop(stopAt);
  }

  private scheduleMeasure = () => {
    if (!this.isPlaying || !this.ctx) return;

    const measure = PIANO_MEASURES[this.measureIndex % PIANO_MEASURES.length];
    const barStart = this.ctx.currentTime + 0.05;

    // Gentle left-hand arpeggio across 4 beats
    measure.leftArpeggio.forEach((freq, idx) => {
      const noteTime = barStart + idx * BEAT_SECONDS;
      const gain = idx === 0 ? 0.052 : 0.038;
      this.playPianoKey(freq, noteTime, 2.8 - idx * 0.25, gain);
    });

    // Delicate right-hand lyrical melody
    measure.rightMelody.forEach((note) => {
      const noteTime = barStart + note.beatOffset * BEAT_SECONDS;
      this.playPianoKey(note.freq, noteTime, note.duration, note.velocity);
    });

    this.measureIndex = (this.measureIndex + 1) % PIANO_MEASURES.length;
    this.timerId = window.setTimeout(this.scheduleMeasure, BEAT_SECONDS * 4 * 1000);
  };

  public async start(): Promise<void> {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.7, now + 1.0);

    this.scheduleMeasure();
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      await this.start();
      return true;
    }
  }
}

export const soloPianoAudio = new SoloPianoEngine();
