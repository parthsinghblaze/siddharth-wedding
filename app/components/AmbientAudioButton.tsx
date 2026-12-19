"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX } from "./Icons";

export interface AmbientAudioHandle {
  startAudio: () => void;
  stopAudio: () => void;
}

const TRACK_SRC =
  "/Sahiba%20(Music%20Video)%20Jasleen%20Royal%20Vijay%20Deverakonda%20Radhika%20Madan%20Stebin%20Priya%20Aditya%20Sudhanshu.mp3";

// Both initial playback (on Open Invitation tap) and every loop start at 38s with smooth fade.
const INITIAL_START_SEC = 38;
const LOOP_START_SEC = 38;
const TARGET_VOLUME = 0.65;
const FADE_IN_MS = 2400;
const LOOP_FADE_IN_MS = 1800;
const FADE_OUT_MS = 650;
const END_FADE_WINDOW_SEC = 2.5;

/**
 * Plays the wedding soundtrack MP3 with smooth fade-in/fade-out.
 * Starts at 38s when the guest taps Open Invitation and loops back to 38s.
 */
export const AmbientAudioButton = forwardRef<AmbientAudioHandle>(
  function AmbientAudioButton(_, ref) {
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const fadeRafRef = useRef<number | null>(null);
    const hasStartedRef = useRef(false);
    const isEndingFadeRef = useRef(false);
    const userPausedRef = useRef(false);

    const cancelFade = useCallback(() => {
      if (fadeRafRef.current !== null) {
        cancelAnimationFrame(fadeRafRef.current);
        fadeRafRef.current = null;
      }
    }, []);

    const fadeVolume = useCallback(
      (
        audio: HTMLAudioElement,
        from: number,
        to: number,
        durationMs: number,
        onDone?: () => void
      ) => {
        cancelFade();
        const startTime = performance.now();
        audio.volume = Math.max(0, Math.min(1, from));

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          // Smooth ease-in-out curve for gentle silk-like volume transitions
          const eased =
            progress < 0.5
              ? 2 * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          const nextVol = from + (to - from) * eased;
          try {
            audio.volume = Math.max(0, Math.min(1, nextVol));
          } catch {
            // Some mobile browsers (e.g. iOS Safari) lock programmatic volume
          }

          if (progress < 1) {
            fadeRafRef.current = requestAnimationFrame(step);
          } else {
            fadeRafRef.current = null;
            onDone?.();
          }
        };

        fadeRafRef.current = requestAnimationFrame(step);
      },
      [cancelFade]
    );

    const seekAndPlay = useCallback(
      (audio: HTMLAudioElement, startSec: number, fadeMs: number) => {
        const doPlay = () => {
          const maxTime =
            Number.isFinite(audio.duration) && audio.duration > 1
              ? Math.max(0, audio.duration - 1)
              : startSec;
          const safeStart = Math.min(startSec, maxTime);

          try {
            audio.currentTime = safeStart;
          } catch {
            // Ignore seek failure if buffer not ready yet
          }

          isEndingFadeRef.current = false;
          audio.volume = 0;

          const playPromise = audio.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise
              .then(() => {
                setPlaying(true);
                fadeVolume(audio, 0, TARGET_VOLUME, fadeMs);
              })
              .catch(() => {
                setPlaying(false);
              });
          } else {
            setPlaying(true);
            fadeVolume(audio, 0, TARGET_VOLUME, fadeMs);
          }
        };

        if (audio.readyState >= 1) {
          doPlay();
        } else {
          const onMeta = () => {
            audio.removeEventListener("loadedmetadata", onMeta);
            doPlay();
          };
          audio.addEventListener("loadedmetadata", onMeta);
          audio.load();
        }
      },
      [fadeVolume]
    );

    const startInternal = useCallback(() => {
      const audio = audioRef.current;
      if (!audio) return;

      userPausedRef.current = false;

      if (!hasStartedRef.current) {
        hasStartedRef.current = true;
        seekAndPlay(audio, INITIAL_START_SEC, FADE_IN_MS);
        return;
      }

      // Resume from current position with smooth fade-in
      const fromVol = audio.paused ? 0 : audio.volume;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setPlaying(true);
            fadeVolume(audio, fromVol, TARGET_VOLUME, 1200);
          })
          .catch(() => {
            setPlaying(false);
          });
      } else {
        setPlaying(true);
        fadeVolume(audio, fromVol, TARGET_VOLUME, 1200);
      }
    }, [fadeVolume, seekAndPlay]);

    const stopInternal = useCallback(() => {
      const audio = audioRef.current;
      if (!audio) return;

      userPausedRef.current = true;
      setPlaying(false);
      fadeVolume(audio, audio.volume, 0, FADE_OUT_MS, () => {
        audio.pause();
      });
    }, [fadeVolume]);

    useImperativeHandle(
      ref,
      () => ({
        startAudio: startInternal,
        stopAudio: stopInternal,
      }),
      [startInternal, stopInternal]
    );

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      // Pre-seek the playhead to 38s once metadata loads so tapping Open Invitation
      // starts playback instantly inside the user gesture on all mobile browsers.
      const preseek = () => {
        if (!hasStartedRef.current && Number.isFinite(audio.duration) && audio.duration > INITIAL_START_SEC) {
          try {
            audio.currentTime = INITIAL_START_SEC;
          } catch {
            // Will seek again inside startInternal
          }
        }
      };
      if (audio.readyState >= 1) {
        preseek();
      } else {
        audio.addEventListener("loadedmetadata", preseek, { once: true });
      }

      // Softly fade out during the final seconds right before looping back to 38s
      const handleTimeUpdate = () => {
        if (userPausedRef.current || audio.paused) return;
        if (!Number.isFinite(audio.duration) || audio.duration <= END_FADE_WINDOW_SEC) {
          return;
        }
        const remaining = audio.duration - audio.currentTime;
        if (remaining <= END_FADE_WINDOW_SEC && !isEndingFadeRef.current) {
          isEndingFadeRef.current = true;
          fadeVolume(
            audio,
            audio.volume,
            0,
            Math.max(300, remaining * 1000)
          );
        }
      };

      const handleEnded = () => {
        if (userPausedRef.current) return;
        seekAndPlay(audio, LOOP_START_SEC, LOOP_FADE_IN_MS);
      };

      audio.addEventListener("timeupdate", handleTimeUpdate);
      audio.addEventListener("ended", handleEnded);

      return () => {
        cancelFade();
        audio.removeEventListener("loadedmetadata", preseek);
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("ended", handleEnded);
        audio.pause();
      };
    }, [cancelFade, fadeVolume, seekAndPlay]);

    const toggle = () => {
      if (playing) {
        stopInternal();
      } else {
        startInternal();
      }
    };

    return (
      <>
        <audio
          ref={audioRef}
          src={TRACK_SRC}
          preload="auto"
          playsInline
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Mute background music" : "Play background music"}
          title={playing ? "Mute Music" : "Play Music"}
          className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-crimson-deep/90 text-gold-champagne border border-gold/60 shadow-[0_8px_28px_rgba(30,4,10,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne cursor-pointer"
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
      </>
    );
  }
);
