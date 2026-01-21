"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import * as Tone from "tone";
import { initAudio, createAnalyzer, getFrequencyData } from "@/lib/audio";

interface UseAudioOptions {
  url?: string;
  fftSize?: number;
  autoPlay?: boolean;
  loop?: boolean;
}

export function useAudio(options: UseAudioOptions = {}) {
  const { url, fftSize = 256, autoPlay = false, loop = true } = options;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const playerRef = useRef<Tone.Player | null>(null);
  const analyzerRef = useRef<Tone.Analyser | null>(null);
  const frequencyDataRef = useRef<Float32Array>(new Float32Array(fftSize / 2));

  // Initialize player
  useEffect(() => {
    if (!url) return;

    analyzerRef.current = createAnalyzer(fftSize);

    playerRef.current = new Tone.Player({
      url,
      loop,
      onload: () => {
        setIsLoaded(true);
        if (playerRef.current) {
          setDuration(playerRef.current.buffer.duration);
        }
      },
    }).connect(analyzerRef.current);

    analyzerRef.current.toDestination();

    return () => {
      playerRef.current?.dispose();
      analyzerRef.current?.dispose();
    };
  }, [url, fftSize, loop]);

  // Auto-play
  useEffect(() => {
    if (autoPlay && isLoaded) {
      play();
    }
  }, [autoPlay, isLoaded]);

  const play = useCallback(async () => {
    await initAudio();

    if (playerRef.current && playerRef.current.loaded) {
      playerRef.current.start();
      setIsPlaying(true);
    }
  }, []);

  const pause = useCallback(() => {
    if (playerRef.current) {
      playerRef.current.stop();
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    if (playerRef.current && playerRef.current.loaded) {
      const wasPlaying = isPlaying;
      playerRef.current.stop();
      playerRef.current.start(undefined, time);
      if (!wasPlaying) {
        playerRef.current.stop();
      }
      setCurrentTime(time);
    }
  }, [isPlaying]);

  const setVolume = useCallback((volume: number) => {
    if (playerRef.current) {
      playerRef.current.volume.value = Tone.gainToDb(volume);
    }
  }, []);

  const getFrequency = useCallback(() => {
    if (analyzerRef.current) {
      frequencyDataRef.current = getFrequencyData(analyzerRef.current);
    }
    return frequencyDataRef.current;
  }, []);

  // Get average frequency for simple visualizations
  const getAverageFrequency = useCallback(() => {
    const data = getFrequency();
    if (data.length === 0) return 0;
    return data.reduce((sum, val) => sum + val, 0) / data.length;
  }, [getFrequency]);

  // Get bass frequency (low frequencies)
  const getBassFrequency = useCallback(() => {
    const data = getFrequency();
    if (data.length === 0) return 0;
    const bassRange = Math.floor(data.length * 0.1);
    let sum = 0;
    for (let i = 0; i < bassRange; i++) {
      sum += data[i];
    }
    return sum / bassRange;
  }, [getFrequency]);

  // Get treble frequency (high frequencies)
  const getTrebleFrequency = useCallback(() => {
    const data = getFrequency();
    if (data.length === 0) return 0;
    const trebleStart = Math.floor(data.length * 0.7);
    let sum = 0;
    for (let i = trebleStart; i < data.length; i++) {
      sum += data[i];
    }
    return sum / (data.length - trebleStart);
  }, [getFrequency]);

  return {
    isPlaying,
    isLoaded,
    currentTime,
    duration,
    play,
    pause,
    toggle,
    seek,
    setVolume,
    getFrequency,
    getAverageFrequency,
    getBassFrequency,
    getTrebleFrequency,
    analyzer: analyzerRef.current,
    player: playerRef.current,
  };
}
