// Turkish Speech Synthesis + Gentle Web Audio Sound Effects Engine
// Designed for special-needs learners: clear pacing, non-startling warm tones, zero external latency.

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioContext) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioContext = new AudioCtx();
    }
  }
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function playTone(
  frequency: number,
  duration: number,
  startTimeOffset = 0,
  volume = 0.12,
  type: OscillatorType = 'sine'
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startTimeOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Soft, warm tactile tap sound */
export function playTapSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.09, 0, 0.08, 'sine');
}

/** Gentle, non-startling "try again" wooden marimba cue (never a harsh buzzer) */
export function playTryAgainSound(enabled: boolean) {
  if (!enabled) return;
  playTone(392, 0.16, 0, 0.09, 'triangle'); // G4
  playTone(349.23, 0.22, 0.14, 0.08, 'triangle'); // F4
}

/** Joyful harp-like ascending chime for correct answers */
export function playSuccessSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.18, 0, 0.12, 'sine'); // C5
  playTone(659.25, 0.18, 0.1, 0.12, 'sine'); // E5
  playTone(783.99, 0.24, 0.2, 0.13, 'sine'); // G5
  playTone(1046.5, 0.42, 0.32, 0.13, 'sine'); // C6
}

/** Warm celebratory fanfare for completing all 8 tasks */
export function playVictorySound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
  const offsets = [0, 0.12, 0.24, 0.36, 0.48];
  const durations = [0.16, 0.16, 0.16, 0.16, 0.55];
  notes.forEach((freq, idx) => {
    playTone(freq, durations[idx], offsets[idx], 0.12, 'triangle');
  });
}

/** Soft sparkle sound when activating visual hint */
export function playHintSound(enabled: boolean) {
  if (!enabled) return;
  playTone(587.33, 0.15, 0, 0.08, 'sine'); // D5
  playTone(880, 0.24, 0.11, 0.08, 'sine'); // A5
}

/** Stop any ongoing speech synthesis immediately */
export function stopSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancellation edge cases
  }
}

/** Pick the best available Turkish voice on the device */
function getTurkishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const exactTr = voices.find((v) => v.lang.toLowerCase() === 'tr-tr');
  if (exactTr) return exactTr;

  const anyTr = voices.find((v) => v.lang.toLowerCase().startsWith('tr'));
  return anyTr || null;
}

/** Speak text clearly in Turkish at a calm, child-friendly pace */
export function speakTurkish(text: string, enabled: boolean, onEnd?: () => void) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.88; // Calm, clear articulation for special-needs learners
    utterance.pitch = 1.05; // Warm, friendly tone

    const voice = getTurkishVoice();
    if (voice) {
      utterance.voice = voice;
    }
    if (onEnd) {
      utterance.onend = onEnd;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Fail gracefully if speechSynthesis is restricted
  }
}
