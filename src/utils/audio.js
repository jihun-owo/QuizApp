let audioCtx;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
};

const playTone = (frequency, type, duration, startTimeOffset = 0, volOpt = 0.1) => {
  initAudio();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;

  const startTime = audioCtx.currentTime + startTimeOffset;
  
  // Fade out effect
  gainNode.gain.setValueAtTime(volOpt, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
};

export const playCorrectSound = () => {
  initAudio();
  playTone(523.25, 'sine', 0.15); // C5
  playTone(659.25, 'sine', 0.15, 0.15); // E5
  playTone(783.99, 'sine', 0.3, 0.3); // G5
};

export const playWrongSound = () => {
  initAudio();
  playTone(300, 'sawtooth', 0.15);
  playTone(250, 'sawtooth', 0.3, 0.15);
};

export const playComboSound = (comboCount) => {
  initAudio();
  const baseFreq = 400 + (comboCount * 50);
  playTone(baseFreq, 'square', 0.1, 0, 0.05);
  playTone(baseFreq * 1.2, 'square', 0.15, 0.1, 0.05);
};

export const playTimeoutSound = () => {
  initAudio();
  playTone(800, 'sawtooth', 0.1, 0, 0.05);
  playTone(800, 'sawtooth', 0.1, 0.2, 0.05);
  playTone(800, 'sawtooth', 0.1, 0.4, 0.05);
};

export const playFinishSound = () => {
  initAudio();
  playTone(440, 'sine', 0.15);
  playTone(554.37, 'sine', 0.15, 0.15);
  playTone(659.25, 'sine', 0.15, 0.3);
  playTone(880, 'sine', 0.4, 0.45);
};
