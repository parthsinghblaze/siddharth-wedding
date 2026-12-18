"use client";

import React, { useEffect, useImperativeHandle, useRef, useState, forwardRef } from "react";
import { Volume2, VolumeX } from "./Icons";

export interface AmbientAudioHandle {
  startAudio: () => void;
  stopAudio: () => void;
}

/**
 * Generates a gentle, serene Indian classical Raag Yaman-inspired
 * tanpura drone (Sa–Pa) and soft breathy flute/shehnai melodic phrases
 * purely with the Web Audio API — instant playback, zero broken MP3 links.
 */
export const AmbientAudioButton = forwardRef<AmbientAudioHandle>(
  function AmbientAudioButton(_, ref) {
    const [playing, setPlaying] = useState(false);
    const ctxRef = useRef<AudioContext | null>(null);
    const masterGainRef = useRef<GainNode | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const droneOscsRef = useRef<OscillatorNode[]>([]);

    const stopInternal = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (masterGainRef.current && ctxRef.current) {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
      }
      const oscs = droneOscsRef.current;
      droneOscsRef.current = [];
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // already stopped
          }
        });
      }, 650);
      setPlaying(false);
    };

    const startInternal = () => {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;

        if (!ctxRef.current) {
          ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }

        // Prevent duplicate drones
        if (droneOscsRef.current.length > 0) {
          if (masterGainRef.current) {
            masterGainRef.current.gain.setTargetAtTime(0.11, ctx.currentTime, 0.4);
          }
          setPlaying(true);
          return;
        }

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.connect(ctx.destination);
        masterGainRef.current = master;

        // Warm low-pass filter so tones sound velvet-soft like a distant flute/tanpura
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(1150, ctx.currentTime);
        lp.Q.setValueAtTime(0.9, ctx.currentTime);
        lp.connect(master);

        // Raag Yaman base in D (Sa = D3 146.83Hz, Pa = A3 220Hz, Sa' = D4 293.66Hz)
        const droneFreqs = [
          { freq: 146.83, type: "sine" as OscillatorType, gain: 0.28 },
          { freq: 220.0, type: "sine" as OscillatorType, gain: 0.16 },
          { freq: 293.66, type: "triangle" as OscillatorType, gain: 0.06 },
        ];

        const oscs: OscillatorNode[] = [];
        droneFreqs.forEach(({ freq, type, gain }) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          g.gain.setValueAtTime(gain, ctx.currentTime);
          osc.connect(g);
          g.connect(lp);
          osc.start();
          oscs.push(osc);
        });
        droneOscsRef.current = oscs;

        // Gentle Raag Yaman scale (N R G M# P D N S')
        const yamanNotes = [
          293.66, // Sa
          329.63, // Re
          369.99, // Ga
          415.3,  // Ma tivra
          440.0,  // Pa
          493.88, // Dha
          554.37, // Ni
          587.33, // Sa'
        ];
        const motif = [0, 1, 2, 4, 2, 4, 5, 6, 7, 6, 4, 2, 1, 0];
        let step = 0;

        const playFluteNote = () => {
          if (!ctxRef.current || !masterGainRef.current) return;
          const now = ctxRef.current.currentTime;
          const freq = yamanNotes[motif[step % motif.length]];
          step += 1;

          const osc = ctxRef.current.createOscillator();
          const vibrato = ctxRef.current.createOscillator();
          const vibGain = ctxRef.current.createGain();
          const env = ctxRef.current.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);

          // Delicate flute/shehnai-like vibrato
          vibrato.frequency.setValueAtTime(4.2, now);
          vibGain.gain.setValueAtTime(2.6, now);
          vibrato.connect(vibGain);
          vibGain.connect(osc.frequency);

          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.14, now + 0.55);
          env.gain.exponentialRampToValueAtTime(0.08, now + 1.9);
          env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

          osc.connect(env);
          env.connect(lp);

          osc.start(now);
          vibrato.start(now);
          osc.stop(now + 3.4);
          vibrato.stop(now + 3.4);
        };

        master.gain.setTargetAtTime(0.11, ctx.currentTime, 0.8);
        playFluteNote();
        timerRef.current = setInterval(playFluteNote, 2600);
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    };

    useImperativeHandle(ref, () => ({
      startAudio: startInternal,
      stopAudio: stopInternal,
    }));

    useEffect(() => {
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        droneOscsRef.current.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore
          }
        });
        if (ctxRef.current) {
          ctxRef.current.close().catch(() => {});
        }
      };
    }, []);

    const toggle = () => {
      if (playing) {
        stopInternal();
      } else {
        startInternal();
      }
    };

    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mute background music" : "Play soft wedding instrumental"}
        title={playing ? "Mute Music" : "Play Shehnai / Flute Ambience"}
        className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-crimson-deep/90 text-gold-champagne border border-gold/60 shadow-[0_8px_28px_rgba(30,4,10,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
      >
        {playing && (
          <span
            className="absolute inset-0 rounded-full border border-gold-champagne/50 animate-ping"
            style={{ animationDuration: "2.8s" }}
            aria-hidden="true"
          />
        )}
        {playing ? (
          <Volume2 className="w-5 h-5 text-gold-champagne" />
        ) : (
          <VolumeX className="w-5 h-5 text-gold/80" />
        )}
      </button>
    );
  }
);
