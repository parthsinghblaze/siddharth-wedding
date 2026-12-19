"use client";

import React, { useEffect, useRef } from "react";

interface FlowerPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  life: number;
  maxLife: number;
  color: string;
  innerColor: string;
  kind: "petal" | "blossom" | "sparkle";
  swayPhase: number;
}

const PETAL_PALETTES = [
  { color: "#E88B98", innerColor: "#F9CCD3" }, // soft rose
  { color: "#E07A16", innerColor: "#F9B855" }, // marigold saffron
  { color: "#F2C96B", innerColor: "#FFF1C4" }, // champagne gold
  { color: "#C84257", innerColor: "#F08C9D" }, // royal crimson rose
  { color: "#FFF6E5", innerColor: "#F4D98D" }, // mogra jasmine
];

/**
 * Silky 60fps Canvas flower petal animation that responds directly to:
 * - Page scrolling / mouse wheel (gentle falling marigold & rose petals)
 * - Finger touch drag on mobile / mouse movement (delicate trailing blossoms)
 * Automatically stops its rAF loop when idle to save battery on mobile phones.
 */
export function PetalScrollTrail({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let lastScrollY = window.scrollY;
    let lastSpawnAt = 0;
    let lastTouchSpawnAt = 0;

    const petals: FlowerPetal[] = [];
    const maxPetals = () => (width < 640 ? 60 : 95);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drawPetalShape = (p: FlowerPetal, alpha: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alpha;

      if (p.kind === "sparkle") {
        const s = p.size * 0.9;
        ctx.fillStyle = "#FFF0BE";
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(s * 0.16, -s * 0.16, s, 0);
        ctx.quadraticCurveTo(s * 0.16, s * 0.16, 0, s);
        ctx.quadraticCurveTo(-s * 0.16, s * 0.16, -s, 0);
        ctx.quadraticCurveTo(-s * 0.16, -s * 0.16, 0, -s);
        ctx.fill();
      } else if (p.kind === "blossom") {
        // Tiny 5-petal marigold/jasmine blossom
        const r = p.size * 0.56;
        ctx.fillStyle = p.color;
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, -r * 0.72, r * 0.44, r * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = p.innerColor;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Graceful curved rose/marigold petal
        const s = p.size;
        const grad = ctx.createRadialGradient(0, -s * 0.2, 0, 0, 0, s);
        grad.addColorStop(0, p.innerColor);
        grad.addColorStop(1, p.color);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.92, -s * 0.55, s * 0.85, s * 0.65, 0, s);
        ctx.bezierCurveTo(-s * 0.85, s * 0.65, -s * 0.92, -s * 0.55, 0, -s);
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.life += 1;
        p.swayPhase += 0.055;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.55;
        p.y += p.vy;
        p.vy = Math.min(p.vy + 0.015, 2.4);
        p.rotation += p.rotSpeed;

        const t = p.life / p.maxLife;
        if (t >= 1 || p.y > height + 30) {
          petals.splice(i, 1);
          continue;
        }

        // Smooth fade-in and gentle fade-out
        const fadeIn = Math.min(1, t * 5);
        const fadeOut = t > 0.62 ? 1 - (t - 0.62) / 0.38 : 1;
        drawPetalShape(p, 0.82 * fadeIn * fadeOut);
      }

      if (petals.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const spawn = (x: number, y: number, count: number, boostVy = 0) => {
      for (let i = 0; i < count; i++) {
        if (petals.length >= maxPetals()) {
          petals.shift();
        }
        const pal =
          PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
        const roll = Math.random();
        const kind: FlowerPetal["kind"] =
          roll < 0.22 ? "blossom" : roll < 0.36 ? "sparkle" : "petal";

        petals.push({
          x: x + (Math.random() - 0.5) * 28,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (0.45 + Math.random() * 1.1) + boostVy,
          size: kind === "blossom" ? 9 + Math.random() * 6 : kind === "sparkle" ? 5 + Math.random() * 4 : 6 + Math.random() * 5,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          life: 0,
          maxLife: 75 + Math.random() * 55,
          color: pal.color,
          innerColor: pal.innerColor,
          kind,
          swayPhase: Math.random() * Math.PI * 2,
        });
      }
      ensureLoop();
    };

    // Scroll burst: petals drift gracefully across viewport as guest scrolls down or up
    const handleScroll = () => {
      const now = performance.now();
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;

      if (Math.abs(delta) < 6 || now - lastSpawnAt < 95) return;
      lastSpawnAt = now;

      const count = Math.min(3, Math.max(1, Math.floor(Math.abs(delta) / 38)));
      for (let i = 0; i < count; i++) {
        // Spawn softly along random horizontal positions near top / mid viewport
        const sx = Math.random() * width;
        const sy = delta > 0 ? Math.random() * height * 0.45 : height * 0.25 + Math.random() * height * 0.5;
        spawn(sx, sy, 1, delta > 0 ? 0.35 : -0.45);
      }
    };

    // Mobile finger drag trail
    const handleTouchMove = (e: TouchEvent) => {
      const now = performance.now();
      if (now - lastTouchSpawnAt < 58) return;
      lastTouchSpawnAt = now;
      const touch = e.touches[0];
      if (!touch) return;
      spawn(touch.clientX, touch.clientY, 2, -0.35);
    };

    // Desktop gentle cursor trail when moving mouse
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastTouchSpawnAt < 85) return;
      lastTouchSpawnAt = now;
      spawn(e.clientX, e.clientY, 1, -0.18);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-30 pointer-events-none select-none w-full h-full"
      aria-hidden="true"
    />
  );
}
