"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  type: "bokeh" | "petal";
  color: string;
  phase: number;
}

/**
 * Lightweight HTML5 Canvas floating marigold petals & warm golden diya bokeh.
 * Keeps frame rate silky on mobile WhatsApp browsers without heavy 3D bundles.
 */
export function FloatingParticles({
  className = "",
  density = 34,
}: {
  className?: string;
  density?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const colors = [
      "rgba(230, 202, 133, 0.72)", // champagne gold
      "rgba(200, 155, 60, 0.65)",  // temple gold
      "rgba(224, 122, 22, 0.58)",  // marigold saffron
      "rgba(245, 220, 158, 0.55)", // soft diya glow
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 640 ? Math.max(18, Math.floor(density * 0.65)) : density;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const isPetal = idx % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isPetal ? 3.5 + Math.random() * 4.5 : 1.5 + Math.random() * 3.2,
        speedY: isPetal ? 0.25 + Math.random() * 0.42 : -0.14 - Math.random() * 0.22,
        speedX: (Math.random() - 0.5) * 0.22,
        opacity: isPetal ? 0.42 + Math.random() * 0.35 : 0.25 + Math.random() * 0.48,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        type: isPetal ? "petal" : "bokeh",
        color: isPetal
          ? idx % 6 === 0
            ? "rgba(224, 122, 22, 0.58)"
            : "rgba(230, 178, 72, 0.52)"
          : colors[idx % colors.length],
        phase: Math.random() * Math.PI * 2,
      };
    });

    let t = 0;
    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(t + p.phase) * (p.type === "petal" ? 0.34 : 0.14);
        p.rotation += p.rotSpeed;

        if (p.type === "petal" && p.y > height + 20) {
          p.y = -16;
          p.x = Math.random() * width;
        } else if (p.type === "bokeh" && p.y < -20) {
          p.y = height + 16;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);

        if (p.type === "petal") {
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity * (0.75 + 0.25 * Math.sin(t * 2 + p.phase));
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.9,
            -p.size * 0.4,
            p.size * 0.9,
            p.size * 0.6,
            0,
            p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.9,
            p.size * 0.6,
            -p.size * 0.9,
            -p.size * 0.4,
            0,
            -p.size
          );
          ctx.fill();
        } else {
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.4);
          glow.addColorStop(0, p.color);
          glow.addColorStop(1, "rgba(230, 202, 133, 0)");
          ctx.globalAlpha = p.opacity * (0.65 + 0.35 * Math.sin(t * 2.2 + p.phase));
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
