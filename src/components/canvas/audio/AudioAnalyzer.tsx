"use client";

import { useRef, useEffect, createContext, useContext, type ReactNode } from "react";
import * as Tone from "tone";
import { initAudio, createAnalyzer, getFrequencyData } from "@/lib/audio";

interface AudioContextValue {
  analyzer: Tone.Analyser | null;
  isPlaying: boolean;
  frequencyData: Float32Array;
  play: () => Promise<void>;
  pause: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function useAudioContext() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudioContext must be used within AudioAnalyzer");
  }
  return context;
}

interface AudioAnalyzerProps {
  children: ReactNode;
  audioUrl?: string;
  useMicrophone?: boolean;
  fftSize?: number;
  onFrequencyUpdate?: (data: Float32Array) => void;
}

export function AudioAnalyzer({
  children,
  audioUrl,
  useMicrophone = false,
  fftSize = 256,
  onFrequencyUpdate,
}: AudioAnalyzerProps) {
  const analyzerRef = useRef<Tone.Analyser | null>(null);
  const playerRef = useRef<Tone.Player | null>(null);
  const micRef = useRef<Tone.UserMedia | null>(null);
  const frequencyDataRef = useRef<Float32Array>(new Float32Array(fftSize / 2));
  const isPlayingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    analyzerRef.current = createAnalyzer(fftSize);

    // Setup audio source
    if (audioUrl) {
      playerRef.current = new Tone.Player({
        url: audioUrl,
        loop: true,
      }).connect(analyzerRef.current);
      analyzerRef.current.toDestination();
    }

    // Animation loop for frequency updates
    const updateFrequency = () => {
      if (analyzerRef.current && isPlayingRef.current) {
        frequencyDataRef.current = getFrequencyData(analyzerRef.current);
        onFrequencyUpdate?.(frequencyDataRef.current);
      }
      rafRef.current = requestAnimationFrame(updateFrequency);
    };
    rafRef.current = requestAnimationFrame(updateFrequency);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      playerRef.current?.dispose();
      micRef.current?.dispose();
      analyzerRef.current?.dispose();
    };
  }, [audioUrl, fftSize, onFrequencyUpdate]);

  const play = async () => {
    await initAudio();

    if (useMicrophone && !micRef.current) {
      micRef.current = new Tone.UserMedia();
      await micRef.current.open();
      micRef.current.connect(analyzerRef.current!);
    }

    if (playerRef.current && playerRef.current.loaded) {
      playerRef.current.start();
    }

    isPlayingRef.current = true;
  };

  const pause = () => {
    if (playerRef.current) {
      playerRef.current.stop();
    }
    if (micRef.current) {
      micRef.current.close();
      micRef.current = null;
    }
    isPlayingRef.current = false;
  };

  const contextValue: AudioContextValue = {
    analyzer: analyzerRef.current,
    isPlaying: isPlayingRef.current,
    frequencyData: frequencyDataRef.current,
    play,
    pause,
  };

  return (
    <AudioContext.Provider value={contextValue}>
      {children}
    </AudioContext.Provider>
  );
}
