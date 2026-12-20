// Lightweight Web Audio API synthesizer for gentle tactile game feedback
// and optional pentatonic ambient resonance during Audio Guide playback.

let audioCtx: AudioContext | null = null;
let ambientTimer: number | null = null;
let ambientGain: GainNode | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isAudioContextSuspended(): boolean {
  return Boolean(audioCtx && audioCtx.state === 'suspended');
}

export function resumeAudioContext(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

export function playTileClick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.065);

  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.08);
}

export function playGentleError(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(165, now + 0.16);

  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.19);
}

export function playVictoryChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  // Vietnamese pentatonic scale notes (C5, D5, E5, G5, A5, C6)
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const start = now + idx * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.09, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.58);
  });
}

// Gentle Dan Tranh-inspired plucked pentatonic ambient background for Audio Guide
const PENTATONIC_HZ = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

function playPluckedAmbientNote(ctx: AudioContext, masterGain: GainNode) {
  const now = ctx.currentTime;
  const freq = PENTATONIC_HZ[Math.floor(Math.random() * PENTATONIC_HZ.length)];

  const osc = ctx.createOscillator();
  const noteGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  noteGain.gain.setValueAtTime(0.001, now);
  noteGain.gain.linearRampToValueAtTime(0.18, now + 0.04);
  noteGain.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);

  osc.connect(noteGain);
  noteGain.connect(masterGain);

  osc.start(now);
  osc.stop(now + 2.5);
}

export function startAmbientResonance(): void {
  stopAmbientResonance();
  const ctx = getAudioContext();
  if (!ctx) return;

  ambientGain = ctx.createGain();
  ambientGain.gain.setValueAtTime(0.16, ctx.currentTime);
  ambientGain.connect(ctx.destination);

  playPluckedAmbientNote(ctx, ambientGain);
  ambientTimer = window.setInterval(() => {
    if (ambientGain && audioCtx) {
      playPluckedAmbientNote(audioCtx, ambientGain);
    }
  }, 2300);
}

export function stopAmbientResonance(): void {
  if (ambientTimer !== null) {
    window.clearInterval(ambientTimer);
    ambientTimer = null;
  }
  if (ambientGain && audioCtx) {
    try {
      ambientGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.15);
    } catch {
      // Ignore cleanup error
    }
    ambientGain = null;
  }
}
