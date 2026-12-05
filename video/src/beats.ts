export const FPS = 30;
export const BPM = 120;
export const BEAT = (FPS * 60) / BPM; // 15 frames
export const BAR = BEAT * 4; // 60 frames

/** Round a frame count up to the next bar line so scene cuts land on the music. */
export const snapUpToBar = (frames: number): number => Math.ceil(frames / BAR) * BAR;

/** 1 on a beat, decaying to 0 before the next one. Scene starts are bar-aligned so local frames work too. */
export const beatPulse = (frame: number): number => Math.pow(1 - (frame % BEAT) / BEAT, 3);
