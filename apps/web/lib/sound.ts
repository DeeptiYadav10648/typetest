import type { GameMode } from "./modes";

export type SoundEffect = "select" | "start" | "advance" | "error" | "finish";

type AudioSession = {
  context: AudioContext;
  master: GainNode;
  timer: number;
  step: number;
  mode: GameMode;
};

let session: AudioSession | null = null;
let muted = true;

function getAudioContextConstructor() {
  return (
    window.AudioContext ??
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  );
}

async function ensureSession(mode: GameMode): Promise<AudioSession | null> {
  if (muted) return null;

  if (!session) {
    const AudioContextConstructor = getAudioContextConstructor();
    if (!AudioContextConstructor) {
      throw new Error("This browser does not support game audio.");
    }

    const context = new AudioContextConstructor();
    const master = context.createGain();
    master.gain.value = 0.58;
    master.connect(context.destination);
    session = { context, master, timer: 0, step: 0, mode };
  }

  await session.context.resume();
  return session;
}

function playMusicNote(current: AudioSession) {
  if (current.context.state === "closed" || muted) return;

  const now = current.context.currentTime;
  const beat = 60 / current.mode.bpm;
  const frequency = current.mode.notes[current.step % current.mode.notes.length];
  const melody = current.context.createOscillator();
  const melodyGain = current.context.createGain();

  melody.type = current.mode.wave;
  melody.frequency.setValueAtTime(frequency, now);
  melodyGain.gain.setValueAtTime(0.0001, now);
  melodyGain.gain.exponentialRampToValueAtTime(0.075, now + 0.025);
  melodyGain.gain.exponentialRampToValueAtTime(0.0001, now + beat * 0.76);
  melody.connect(melodyGain);
  melodyGain.connect(current.master);
  melody.start(now);
  melody.stop(now + beat * 0.8);

  if (current.step % 2 === 0) {
    const bass = current.context.createOscillator();
    const bassGain = current.context.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(frequency / 2, now);
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + beat * 0.6);
    bass.connect(bassGain);
    bassGain.connect(current.master);
    bass.start(now);
    bass.stop(now + beat * 0.65);
  }

  current.step += 1;
  current.timer = window.setTimeout(() => playMusicNote(current), beat * 1000);
}

async function startMusic(mode: GameMode) {
  if (muted) return;
  const current = await ensureSession(mode);
  if (!current) return;

  window.clearTimeout(current.timer);
  current.mode = mode;
  current.step = 0;
  playMusicNote(current);
}

export async function setSoundEnabled(enabled: boolean, mode: GameMode) {
  if (!enabled) {
    await stopSounds();
    return;
  }

  muted = false;
  try {
    await startMusic(mode);
  } catch (error) {
    muted = true;
    const previous = session;
    session = null;
    if (previous && previous.context.state !== "closed") {
      await previous.context.close();
    }
    throw error;
  }
}

export async function stopSounds() {
  muted = true;
  const previous = session;
  session = null;
  if (!previous) return;
  window.clearTimeout(previous.timer);
  if (previous.context.state !== "closed") await previous.context.close();
}

export async function setSoundMode(mode: GameMode) {
  await startMusic(mode);
}

function playTone(
  current: AudioSession,
  startFrequency: number,
  endFrequency: number,
  duration: number,
  waveform: OscillatorType,
  peak: number,
  filterType: BiquadFilterType = "lowpass",
) {
  if (current.context.state === "closed") return;
  const now = current.context.currentTime;
  const oscillator = current.context.createOscillator();
  const filter = current.context.createBiquadFilter();
  const envelope = current.context.createGain();

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(startFrequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(
    Math.max(1, endFrequency),
    now + duration,
  );
  filter.type = filterType;
  filter.frequency.setValueAtTime(Math.max(startFrequency, endFrequency) * 2, now);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.exponentialRampToValueAtTime(peak, now + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(current.master);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.01);
}

function playNoise(
  current: AudioSession,
  duration: number,
  centerFrequency: number,
  peak: number,
  filterType: BiquadFilterType,
) {
  if (current.context.state === "closed") return;
  const { context } = current;
  const length = Math.max(1, Math.floor(context.sampleRate * duration));
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }

  const now = context.currentTime;
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();
  source.buffer = buffer;
  filter.type = filterType;
  filter.frequency.setValueAtTime(centerFrequency, now);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.exponentialRampToValueAtTime(peak, now + 0.008);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(current.master);
  source.start(now);
  source.stop(now + duration);
}

function playVictory(current: AudioSession) {
  const base = current.mode.notes[1];
  playTone(current, base, base, 0.16, "sine", 0.1);
  window.setTimeout(() => playTone(current, base * 1.25, base * 1.25, 0.24, "sine", 0.1), 110);
}

export async function playModeEffect(
  mode: GameMode,
  effect: SoundEffect,
  progress = 0,
) {
  const current = await ensureSession(mode);
  if (!current) return;

  if (effect === "finish") {
    current.mode = mode;
    playVictory(current);
    return;
  }

  if (effect === "error") {
    playTone(current, 185, 125, 0.16, "triangle", 0.075);
    return;
  }

  const intensity = Math.max(0.2, Math.min(1, progress));
  switch (mode.id) {
    case "racing":
      playTone(
        current,
        effect === "start" ? 62 : 82 + intensity * 28,
        effect === "start" ? 235 : 150 + intensity * 180,
        effect === "start" ? 0.58 : 0.24,
        "sawtooth",
        effect === "start" ? 0.13 : 0.09,
      );
      if (effect !== "start") playNoise(current, 0.12, 320, 0.025, "lowpass");
      break;
    case "tower":
      playTone(current, 560, 175, 0.28, "sine", 0.11);
      playNoise(current, 0.19, 1150, 0.065, "bandpass");
      break;
    case "dungeon":
      playTone(current, 195, 76, 0.26, "triangle", 0.1);
      playTone(current, 720, 260, 0.18, "sine", 0.025);
      break;
    case "space":
      playTone(current, 1150, 175, 0.17, "square", 0.07, "highpass");
      break;
    case "zombie":
      playTone(current, 115, 58, 0.3, "sawtooth", 0.09);
      playNoise(current, 0.11, 240, 0.025, "lowpass");
      break;
    case "parkour":
      playTone(current, 240, 110, 0.14, "triangle", 0.09);
      playNoise(current, 0.12, 1400, 0.025, "highpass");
      break;
    case "treasure":
      playTone(current, 640, 960, 0.12, "sine", 0.085);
      window.setTimeout(
        () => playTone(current, 850, 1280, 0.16, "sine", 0.075),
        80,
      );
      break;
    case "battle":
      playTone(current, 880, 310, 0.1, "square", 0.045, "highpass");
      break;
  }
}

export function isSoundMuted() {
  return muted;
}
