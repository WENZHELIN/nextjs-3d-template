"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as Tone from "tone";

interface AudioAnalyzerProps {
  audioUrl?: string;
  fftSize?: number;
  smoothing?: number;
  onAnalysis?: (data: {
    frequency: Float32Array;
    waveform: Float32Array;
    volume: number;
  }) => void;
}

export function useAudioAnalyzer({
  audioUrl,
  fftSize = 256,
  smoothing = 0.8,
  onAnalysis,
}: AudioAnalyzerProps) {
  const analyzerRef = useRef<Tone.Analyser | null>(null);
  const waveformRef = useRef<Tone.Analyser | null>(null);
  const playerRef = useRef<Tone.Player | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Create analyzers
    analyzerRef.current = new Tone.Analyser("fft", fftSize);
    analyzerRef.current.smoothing = smoothing;
    waveformRef.current = new Tone.Analyser("waveform", fftSize);

    if (audioUrl) {
      playerRef.current = new Tone.Player({
        url: audioUrl,
        onload: () => setIsLoaded(true),
      })
        .connect(analyzerRef.current)
        .connect(waveformRef.current)
        .toDestination();
    }

    return () => {
      playerRef.current?.dispose();
      analyzerRef.current?.dispose();
      waveformRef.current?.dispose();
    };
  }, [audioUrl, fftSize, smoothing]);

  const play = useCallback(async () => {
    if (Tone.context.state !== "running") {
      await Tone.start();
    }
    playerRef.current?.start();
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    playerRef.current?.stop();
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  useFrame(() => {
    if (analyzerRef.current && waveformRef.current && onAnalysis) {
      const frequency = analyzerRef.current.getValue() as Float32Array;
      const waveform = waveformRef.current.getValue() as Float32Array;

      // Calculate average volume
      let sum = 0;
      for (let i = 0; i < frequency.length; i++) {
        sum += frequency[i] + 140; // Normalize from -140dB to 0dB range
      }
      const volume = sum / frequency.length / 140;

      onAnalysis({ frequency, waveform, volume });
    }
  });

  return {
    isPlaying,
    isLoaded,
    play,
    pause,
    toggle,
    analyzer: analyzerRef.current,
  };
}

// Microphone input analyzer
export function useMicrophoneAnalyzer({
  fftSize = 256,
  smoothing = 0.8,
  onAnalysis,
}: Omit<AudioAnalyzerProps, "audioUrl">) {
  const analyzerRef = useRef<Tone.Analyser | null>(null);
  const micRef = useRef<Tone.UserMedia | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    analyzerRef.current = new Tone.Analyser("fft", fftSize);
    analyzerRef.current.smoothing = smoothing;
    micRef.current = new Tone.UserMedia();

    return () => {
      micRef.current?.close();
      micRef.current?.dispose();
      analyzerRef.current?.dispose();
    };
  }, [fftSize, smoothing]);

  const start = useCallback(async () => {
    try {
      await micRef.current?.open();
      micRef.current?.connect(analyzerRef.current!);
      setIsActive(true);
    } catch (error) {
      console.error("Microphone access denied:", error);
    }
  }, []);

  const stop = useCallback(() => {
    micRef.current?.close();
    setIsActive(false);
  }, []);

  useFrame(() => {
    if (analyzerRef.current && isActive && onAnalysis) {
      const frequency = analyzerRef.current.getValue() as Float32Array;

      let sum = 0;
      for (let i = 0; i < frequency.length; i++) {
        sum += frequency[i] + 140;
      }
      const volume = sum / frequency.length / 140;

      onAnalysis({
        frequency,
        waveform: new Float32Array(fftSize),
        volume,
      });
    }
  });

  return {
    isActive,
    start,
    stop,
  };
}
