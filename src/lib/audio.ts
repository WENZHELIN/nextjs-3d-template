"use client";

import * as Tone from "tone";

// Audio context state
let isInitialized = false;

// Initialize audio context (must be called after user gesture)
export async function initAudio(): Promise<void> {
  if (isInitialized) return;

  await Tone.start();
  isInitialized = true;
}

// Check if audio is initialized
export function isAudioReady(): boolean {
  return isInitialized && Tone.context.state === "running";
}

// Get current audio context state
export function getAudioState(): AudioContextState {
  return Tone.context.state;
}

// Create audio analyzer
export function createAnalyzer(
  fftSize: number = 256
): Tone.Analyser {
  return new Tone.Analyser("fft", fftSize);
}

// Create waveform analyzer
export function createWaveformAnalyzer(size: number = 1024): Tone.Analyser {
  return new Tone.Analyser("waveform", size);
}

// Audio player with analyzer
export function createAudioPlayer(
  url: string,
  options: Partial<Tone.PlayerOptions> = {}
): { player: Tone.Player; analyzer: Tone.Analyser } {
  const analyzer = createAnalyzer();
  const player = new Tone.Player({
    url,
    loop: true,
    ...options,
  }).connect(analyzer);
  analyzer.toDestination();

  return { player, analyzer };
}

// Microphone input with analyzer
export async function createMicrophoneInput(): Promise<{
  mic: Tone.UserMedia;
  analyzer: Tone.Analyser;
}> {
  const analyzer = createAnalyzer();
  const mic = new Tone.UserMedia();
  await mic.open();
  mic.connect(analyzer);

  return { mic, analyzer };
}

// Get frequency data as normalized array (0-1)
export function getFrequencyData(analyzer: Tone.Analyser): Float32Array {
  const values = analyzer.getValue() as Float32Array;
  const normalized = new Float32Array(values.length);

  for (let i = 0; i < values.length; i++) {
    // Convert dB to normalized value (assuming -100dB to 0dB range)
    normalized[i] = Math.max(0, Math.min(1, (values[i] + 100) / 100));
  }

  return normalized;
}

// Get waveform data
export function getWaveformData(analyzer: Tone.Analyser): Float32Array {
  return analyzer.getValue() as Float32Array;
}

// Re-export Tone for advanced usage
export { Tone };
