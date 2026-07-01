"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface AmbientSoundContextValue {
  enabled: boolean;
  toggle: () => void;
}

const AmbientSoundContext = createContext<AmbientSoundContextValue | null>(null);

const STORAGE_KEY = "reflect-ambient-sound";

function startDrone() {
  const ctx = new AudioContext();
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0;
  masterGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2);
  masterGain.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 800;
  filter.connect(masterGain);

  [110, 165, 220].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05 + i * 0.02;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 4;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    osc.connect(filter);
    osc.start();
    lfo.start();
  });

  return { ctx, gain: masterGain };
}

export function AmbientSoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(localStorage.getItem(STORAGE_KEY) === "on");
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const { ctx, gain } = startDrone();
    return () => {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => ctx.close(), 500);
    };
  }, [enabled]);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      return next;
    });
  };

  return (
    <AmbientSoundContext.Provider value={{ enabled, toggle }}>
      {children}
    </AmbientSoundContext.Provider>
  );
}

export function useAmbientSound() {
  const ctx = useContext(AmbientSoundContext);
  if (!ctx) {
    throw new Error("useAmbientSound must be used within AmbientSoundProvider");
  }
  return ctx;
}
