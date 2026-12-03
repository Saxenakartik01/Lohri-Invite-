/**
 * Web Audio API synthesizer for a realistic Indian dholak (double-headed hand drum).
 * Combines a deep resonant Bayan (bass head) with a crisp Dayan/Chanti (treble head)
 * and plays a festive Lohri rhythm or responsive single strokes on rapid taps.
 */

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let lastTapAt = 0;
let strokeIndex = 0;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

/** Deep, resonant left-head (Bayan) strike: "Ge" / bass component of "Dha". */
function triggerBayan(ctx: AudioContext, time: number, velocity = 1) {
  // Fundamental skin resonance with pitch bend
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(148 * (0.97 + Math.random() * 0.06), time);
  osc.frequency.exponentialRampToValueAtTime(72, time + 0.05);
  osc.frequency.exponentialRampToValueAtTime(58, time + 0.34);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.75 * velocity, time + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.42);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.44);

  // Membrane overtone (~1.58x modal ratio for stretched drumhead)
  const overtone = ctx.createOscillator();
  const overGain = ctx.createGain();
  overtone.type = "triangle";
  overtone.frequency.setValueAtTime(220, time);
  overtone.frequency.exponentialRampToValueAtTime(106, time + 0.06);

  overGain.gain.setValueAtTime(0.001, time);
  overGain.gain.linearRampToValueAtTime(0.18 * velocity, time + 0.004);
  overGain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);

  overtone.connect(overGain);
  overGain.connect(ctx.destination);
  overtone.start(time);
  overtone.stop(time + 0.18);

  // Warm palm thud transient
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(420, time);
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.28 * velocity, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(time);
  noise.stop(time + 0.05);
}

/** Crisp right-head (Dayan / Chanti) strike: "Na" / "Ta". */
function triggerDayan(ctx: AudioContext, time: number, velocity = 1) {
  // Woody rim / tuned treble membrane tone
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(365 * (0.98 + Math.random() * 0.04), time);
  osc.frequency.exponentialRampToValueAtTime(255, time + 0.045);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.42 * velocity, time + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.15);

  // High-pitched syahi/skin snap
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1180, time);
  filter.Q.setValueAtTime(2.6, time);
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.45 * velocity, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(time);
  noise.stop(time + 0.065);
}

/** Combined "Dha" stroke (Bayan + Dayan together). */
function triggerDha(ctx: AudioContext, time: number, velocity = 1) {
  triggerBayan(ctx, time, velocity);
  triggerDayan(ctx, time + 0.004, velocity * 0.85);
}

/**
 * Plays a realistic dholak sound when a user clicks any dholak on the site.
 * - First click (or after a pause): plays a lively 4-beat Lohri dholak groove ("Dha - Na - Ge - Dha!").
 * - Rapid subsequent clicks: plays responsive alternating strokes so the user can drum along.
 */
export function playDholakSound() {
  const ctx = getContext();
  if (!ctx) return;

  const nowMs = performance.now();
  const t = ctx.currentTime + 0.01;

  if (nowMs - lastTapAt < 420) {
    // Rapid tapping mode: alternate strokes so the user can drum freely
    const pattern = strokeIndex % 4;
    strokeIndex += 1;
    if (pattern === 0) triggerDha(ctx, t, 0.95);
    else if (pattern === 1) triggerDayan(ctx, t, 0.82);
    else if (pattern === 2) triggerBayan(ctx, t, 0.85);
    else triggerDha(ctx, t, 1.0);
  } else {
    // Single click: play a short, festive 4-stroke dholak phrase
    strokeIndex = 0;
    triggerDha(ctx, t, 0.95);
    triggerDayan(ctx, t + 0.16, 0.72);
    triggerBayan(ctx, t + 0.30, 0.82);
    triggerDha(ctx, t + 0.46, 1.0);
  }

  lastTapAt = nowMs;
}

