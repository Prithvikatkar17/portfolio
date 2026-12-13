"use client";

import * as React from "react";

let soundEnabled = false;
let audioCtx: AudioContext | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSoundSnapshot() {
  return soundEnabled;
}

function getServerSoundSnapshot() {
  return false;
}

function ensureAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playTick(frequency = 680) {
  if (!soundEnabled || typeof window === "undefined") return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, now);
    osc.frequency.exponentialRampToValueAtTime(frequency * 0.65, now + 0.035);

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // Ignore audio synthesis errors in restricted environments
  }
}

export function SoundToggle() {
  const enabled = React.useSyncExternalStore(
    subscribeSound,
    getSoundSnapshot,
    getServerSoundSnapshot
  );

  const handleToggle = () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      ensureAudioContext();
      playTick(820);
    }
    notifyListeners();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute UI sound ticks" : "Enable UI sound ticks"}
      className="pointer-events-auto inline-flex h-8 items-center rounded-full border border-white/[0.08] bg-[#08080a]/80 px-3 font-mono text-[11px] text-zinc-400 backdrop-blur-md transition-colors hover:border-white/[0.2] hover:text-white"
    >
      [SOUND:{" "}
      <span className={enabled ? "ml-1 text-sky-400" : "ml-1 text-zinc-500"}>
        {enabled ? "ON" : "OFF"}
      </span>
      ]
    </button>
  );
}
