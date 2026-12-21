let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Soft wooden pop when putting on or removing clothing */
export function playEquipSound(enabled: boolean) {
  if (!enabled) return;
  playTone(460, 0.09, 'triangle', 0.07, 0);
  playTone(580, 0.08, 'sine', 0.05, 0.03);
}

export function playRemoveSound(enabled: boolean) {
  if (!enabled) return;
  playTone(360, 0.08, 'triangle', 0.05, 0);
}

/** Friendly positive chime when picking an ideal item or correct quiz answer */
export function playPositiveSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'sine', 0.08, 0); // C5
  playTone(659.25, 0.18, 'sine', 0.08, 0.07); // E5
}

/** Gentle non-punitive nudge sound for an unsuitable item */
export function playGentleWarnSound(enabled: boolean) {
  if (!enabled) return;
  playTone(349.23, 0.14, 'triangle', 0.06, 0); // F4
  playTone(311.13, 0.18, 'triangle', 0.05, 0.09); // Eb4
}

/** Warm celebratory Ethiopian pentatonic-inspired arpeggio (tizita-like!) */
export function playCelebrateSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [392.0, 440.0, 523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    playTone(freq, 0.28, 'sine', 0.085, i * 0.075);
  });
}
