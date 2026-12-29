"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface TrackDef {
  name: string;
  bpm: number;
  leadWave: OscillatorType;
  lead: number[];
  chords: number[][];
  bass: number[];
  color: string;
}

// Upgraded cinematic multi-layer Story-only synth tracks
export const SYNTH_TRACKS: TrackDef[] = [
  {
    name: "HERO THEME",
    bpm: 122,
    leadWave: "triangle",
    lead: [392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 440.0],
    chords: [
      [196.0, 246.94, 293.66],
      [164.81, 196.0, 246.94],
      [130.81, 164.81, 196.0],
      [146.83, 185.0, 220.0],
    ],
    bass: [98.0, 98.0, 82.41, 82.41, 65.41, 65.41, 73.42, 73.42],
    color: "#C6FF00",
  },
  {
    name: "HYPERDRIVE",
    bpm: 136,
    leadWave: "sawtooth",
    lead: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66],
    chords: [
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
      [164.81, 196.0, 246.94],
    ],
    bass: [110.0, 110.0, 87.31, 87.31, 98.0, 98.0, 82.41, 82.41],
    color: "#FF4D8D",
  },
  {
    name: "NIGHT CODER",
    bpm: 94,
    leadWave: "sine",
    lead: [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63],
    chords: [
      [146.83, 174.61, 220.0, 261.63],
      [116.54, 146.83, 174.61, 220.0],
      [130.81, 164.81, 196.0, 246.94],
      [110.0, 130.81, 164.81, 196.0],
    ],
    bass: [73.42, 73.42, 58.27, 58.27, 65.41, 65.41, 55.0, 55.0],
    color: "#00E5C3",
  },
];

interface SoundContextValue {
  playing: boolean;
  audioUnlocked: boolean;
  trackIndex: number;
  trackName: string;
  trackColor: string;
  storyModeOpen: boolean;
  setStoryModeOpen: (open: boolean) => void;
  unlockAudio: () => void;
  startMusic: () => void;
  stopMusic: () => void;
  togglePlay: () => void;
  nextTrack: () => void;
  playClick: () => void;
  playStamp: () => void;
  playReaction: () => void;
  playFanfare: () => void;
  playWhoosh: (intensity?: number) => void;
  playHeroRevealHit: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [storyModeOpen, setStoryModeOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stepRef = useRef(0);

  const ensureCtx = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      audioCtxRef.current = new Ctx();
    }
    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current
        .resume()
        .then(() => {
          if (audioCtxRef.current?.state === "running") {
            setAudioUnlocked(true);
          }
        })
        .catch(() => setAudioUnlocked(false));
    } else if (audioCtxRef.current.state === "running") {
      setAudioUnlocked(true);
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType,
      gainAmt: number,
      filterFreq = 1800
    ) => {
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterFreq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainAmt, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    []
  );

  const playKick = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }, []);

  // Automatically stop soundtrack whenever Story mode closes
  useEffect(() => {
    if (!storyModeOpen) {
      setPlaying(false);
    }
  }, [storyModeOpen]);

  // Unlock AudioContext on first user interaction while inside Story
  useEffect(() => {
    if (!playing || !storyModeOpen || audioUnlocked) return;
    const unlock = () => {
      const ctx = ensureCtx();
      if (ctx && ctx.state === "running") {
        setAudioUnlocked(true);
      }
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [playing, storyModeOpen, audioUnlocked, ensureCtx]);

  // Layered multi-voice sequencer — ONLY runs when storyModeOpen is true!
  useEffect(() => {
    if (!playing || !storyModeOpen) return;
    const track = SYNTH_TRACKS[trackIndex];
    const stepMs = (60 / track.bpm / 2) * 1000;

    const timer = window.setInterval(() => {
      if (audioCtxRef.current?.state !== "running") return;
      const step = stepRef.current;
      const leadNote = track.lead[step % track.lead.length];
      const bassNote = track.bass[step % track.bass.length];

      // Melodic arpeggio
      playTone(leadNote, (stepMs / 1000) * 0.85, track.leadWave, 0.026, 2200);

      // Warm chord pad on every bar
      if (step % 4 === 0) {
        const chord = track.chords[Math.floor(step / 4) % track.chords.length];
        chord.forEach((n) => {
          playTone(n, (stepMs / 1000) * 3.8, "triangle", 0.016, 950);
        });
      }

      // Bass + subtle kick pulse
      if (step % 2 === 0) {
        playTone(bassNote, (stepMs / 1000) * 1.45, "triangle", 0.055, 520);
        playKick();
      }

      stepRef.current += 1;
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [playing, storyModeOpen, trackIndex, playTone, playKick]);

  const unlockAudio = useCallback(() => {
    ensureCtx();
  }, [ensureCtx]);

  const playWhoosh = useCallback(
    (intensity = 1) => {
      const ctx = ensureCtx();
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const duration = 0.72;

      // White noise burst swept through a resonant bandpass filter = cinematic whoosh
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.setValueAtTime(1.8, now);
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + duration * 0.42);
      filter.frequency.exponentialRampToValueAtTime(260, now + duration);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.22 * intensity, now + duration * 0.34);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration + 0.04);

      // Subtle sub-bass sweep underneath for trailer punch
      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(115, now);
      sub.frequency.exponentialRampToValueAtTime(36, now + 0.48);
      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.linearRampToValueAtTime(0.11 * intensity, now + 0.08);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      sub.connect(subGain);
      subGain.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.55);
    },
    [ensureCtx]
  );

  const playHeroRevealHit = useCallback(() => {
    const ctx = ensureCtx();
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;

    // Punchy impact bass drop
    const boom = ctx.createOscillator();
    const boomGain = ctx.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(150, now);
    boom.frequency.exponentialRampToValueAtTime(42, now + 0.36);
    boomGain.gain.setValueAtTime(0.18, now);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    boom.connect(boomGain);
    boomGain.connect(ctx.destination);
    boom.start(now);
    boom.stop(now + 0.45);

    // Bright hero chord sting
    [392.0, 523.25, 659.25, 783.99].forEach((freq, idx) => {
      window.setTimeout(() => playTone(freq, 0.42, "triangle", 0.032, 2600), idx * 45);
    });
  }, [ensureCtx, playTone]);

  const startMusic = useCallback(() => {
    ensureCtx();
    setPlaying(true);
  }, [ensureCtx]);

  const stopMusic = useCallback(() => {
    setPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    ensureCtx();
    setPlaying((p) => !p);
  }, [ensureCtx]);

  const nextTrack = useCallback(() => {
    stepRef.current = 0;
    ensureCtx();
    setTrackIndex((i) => (i + 1) % SYNTH_TRACKS.length);
  }, [ensureCtx]);

  const playClick = useCallback(() => {
    if (!storyModeOpen || !playing) return;
    playTone(540, 0.05, "triangle", 0.022, 2400);
  }, [storyModeOpen, playing, playTone]);

  const playStamp = useCallback(() => {
    if (!storyModeOpen || !playing) return;
    playTone(170, 0.12, "sawtooth", 0.045, 700);
  }, [storyModeOpen, playing, playTone]);

  const playReaction = useCallback(() => {
    if (!storyModeOpen) return;
    ensureCtx();
    playTone(660, 0.06, "triangle", 0.035);
    window.setTimeout(() => playTone(920, 0.08, "triangle", 0.03), 45);
  }, [storyModeOpen, ensureCtx, playTone]);

  const playFanfare = useCallback(() => {
    if (!storyModeOpen) return;
    ensureCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => playTone(n, 0.22, "triangle", 0.032, 2400), idx * 85);
    });
  }, [storyModeOpen, ensureCtx, playTone]);

  const activeTrack = SYNTH_TRACKS[trackIndex];

  // NO floating music player on homepage or non-story pages!
  return (
    <SoundContext.Provider
      value={{
        playing,
        audioUnlocked,
        trackIndex,
        trackName: activeTrack.name,
        trackColor: activeTrack.color,
        storyModeOpen,
        setStoryModeOpen,
        unlockAudio,
        startMusic,
        stopMusic,
        togglePlay,
        nextTrack,
        playClick,
        playStamp,
        playReaction,
        playFanfare,
        playWhoosh,
        playHeroRevealHit,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within <SoundProvider>");
  return ctx;
}
