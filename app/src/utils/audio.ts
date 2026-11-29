export function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function playTone(kind: 'correct' | 'wrong' | 'complete' | 'tap', enabled = true): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const scheduleNote = (freq: number, startOffset: number, duration: number, type: OscillatorType = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.07, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (kind === 'correct') {
      scheduleNote(523.25, 0, 0.14);
      scheduleNote(659.25, 0.09, 0.22);
    } else if (kind === 'wrong') {
      scheduleNote(260, 0, 0.16, 'triangle');
      scheduleNote(210, 0.1, 0.22, 'triangle');
    } else if (kind === 'complete') {
      scheduleNote(523.25, 0, 0.12);
      scheduleNote(659.25, 0.1, 0.12);
      scheduleNote(783.99, 0.2, 0.28);
    } else {
      scheduleNote(440, 0, 0.07);
    }
  } catch {
    // Ignore browser autoplay restrictions silently
  }
}

export function speakEnglish(
  text: string,
  rate: 'normal' | 'slow' = 'normal',
  soundEnabled = true,
  onDone?: () => void
): void {
  if (typeof window === 'undefined') {
    onDone?.();
    return;
  }
  playTone('tap', soundEnabled);
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate === 'slow' ? 0.62 : 0.94;
      utterance.onend = () => onDone?.();
      utterance.onerror = () => onDone?.();
      window.speechSynthesis.speak(utterance);
      // Fallback timer in case browser SpeechSynthesis doesn't fire onend
      window.setTimeout(() => onDone?.(), rate === 'slow' ? 2400 : 1500);
      return;
    }
  } catch {
    // Fall back to visual playback duration
  }
  window.setTimeout(() => onDone?.(), 1000);
}
