/**
 * Web Audio API festive Lohri background music generator.
 * Synthesizes a warm tanpura drone, soft folk plucked melody (Pahadi/Bhupali scale),
 * and gentle dholak rhythm pulse with smooth fade-in / fade-out.
 */

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let droneGain: GainNode | null = null;
let droneOscs: OscillatorNode[] = [];
let loopTimer: number | null = null;
let playing = false;
let step = 0;

// Warm D-major pentatonic / Pahadi folk scale frequencies (Hz): D4, E4, F#4, A4, B4, D5, E5
const MELODY_PATTERN = [
  293.66, 329.63, 369.99, 440.0, 493.88, 440.0, 369.99, 329.63,
  293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99, 293.66,
];

function ensureAudio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) {
    ctx = new AudioCtor();
  }
  if (ctx.state === "suspended") {
    void ctx.resume();
  }
  return ctx;
}

function playPluckNote(audio: AudioContext, dest: AudioNode, freq: number, time: number, accent = false) {
  const osc = audio.createOscillator();
  const harmonic = audio.createOscillator();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, time);

  harmonic.type = "sine";
  harmonic.frequency.setValueAtTime(freq * 2, time);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(accent ? 1900 : 1450, time);
  filter.frequency.exponentialRampToValueAtTime(420, time + 0.55);

  const peak = accent ? 0.16 : 0.11;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(peak, time + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.72);

  const harmGain = audio.createGain();
  harmGain.gain.setValueAtTime(0.28, time);

  osc.connect(filter);
  harmonic.connect(harmGain);
  harmGain.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc.start(time);
  harmonic.start(time);
  osc.stop(time + 0.76);
  harmonic.stop(time + 0.76);
}

function playSoftPulse(audio: AudioContext, dest: AudioNode, time: number, bass: boolean) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "sine";
  if (bass) {
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(62, time + 0.12);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.14, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.24);
  } else {
    osc.frequency.setValueAtTime(320, time);
    osc.frequency.exponentialRampToValueAtTime(210, time + 0.05);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.06, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.09);
  }
  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + 0.26);
}

function scheduleBeat() {
  if (!playing || !ctx || !masterGain) return;
  const now = ctx.currentTime + 0.02;
  const freq = MELODY_PATTERN[step % MELODY_PATTERN.length];
  const isAccent = step % 4 === 0;

  playPluckNote(ctx, masterGain, freq, now, isAccent);
  if (step % 2 === 0) {
    playSoftPulse(ctx, masterGain, now, step % 4 === 0);
  }

  step += 1;
}

export function startLohriMusic(): boolean {
  const audio = ensureAudio();
  if (!audio) return false;
  if (playing) return true;

  playing = true;
  step = 0;

  masterGain = audio.createGain();
  masterGain.gain.setValueAtTime(0.001, audio.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.75, audio.currentTime + 0.6);
  masterGain.connect(audio.destination);

  // Soft warm drone (D3 + A3)
  droneGain = audio.createGain();
  droneGain.gain.setValueAtTime(0.045, audio.currentTime);
  droneGain.connect(masterGain);

  const droneFreqs = [146.83, 220.0];
  droneOscs = droneFreqs.map((f) => {
    const o = audio.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f, audio.currentTime);
    o.connect(droneGain!);
    o.start();
    return o;
  });

  scheduleBeat();
  loopTimer = window.setInterval(scheduleBeat, 360);
  return true;
}

export function stopLohriMusic() {
  playing = false;
  if (loopTimer !== null) {
    window.clearInterval(loopTimer);
    loopTimer = null;
  }

  const audio = ctx;
  const gain = masterGain;
  const oscs = droneOscs;
  masterGain = null;
  droneGain = null;
  droneOscs = [];

  if (audio && gain) {
    const t = audio.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          /* already stopped */
        }
      });
      try {
        gain.disconnect();
      } catch {
        /* ignore */
      }
    }, 380);
  }
}

export function toggleLohriMusic(): boolean {
  if (playing) {
    stopLohriMusic();
    return false;
  }
  return startLohriMusic();
}

