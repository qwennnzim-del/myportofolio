let audioCtx: AudioContext | null = null;

const getAudioCtx = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

function playTone(freq: number, type: OscillatorType, duration: number, vol: number = 0.05) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.error("Audio play failed", e);
  }
}

export const playClickSound = () => playTone(600, 'sine', 0.1, 0.05);
export const playMenuOpenSound = () => {
  playTone(400, 'sine', 0.1, 0.05);
  setTimeout(() => playTone(600, 'sine', 0.1, 0.05), 100);
};
export const playMenuCloseSound = () => {
  playTone(600, 'sine', 0.1, 0.05);
  setTimeout(() => playTone(400, 'sine', 0.1, 0.05), 100);
};
export const playUserMoveSound = () => playTone(800, 'sine', 0.1, 0.05);
export const playAIMoveSound = () => playTone(400, 'triangle', 0.15, 0.05);
export const playScoreSound = () => {
  playTone(523.25, 'sine', 0.1, 0.05); // C5
  setTimeout(() => playTone(659.25, 'sine', 0.1, 0.05), 100); // E5
  setTimeout(() => playTone(783.99, 'sine', 0.2, 0.05), 200); // G5
};
export const playGameOverSound = () => {
  playTone(400, 'square', 0.2, 0.05);
  setTimeout(() => playTone(300, 'square', 0.3, 0.05), 200);
};
