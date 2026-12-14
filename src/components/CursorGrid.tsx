"use client";

import React, { useEffect, useRef } from "react";

export interface CursorGridProps {
  cellSize?: number;
  color?: string;
  highlight?: "area" | "cell";
  gridStyle?: "lines" | "dots";
  radius?: number;
  holdTime?: number;
  fadeDuration?: number;
  fillOpacity?: number;
  gridOpacity?: number;
  spotlight?: number;
  clickPulse?: boolean;
  className?: string;
  children?: React.ReactNode;
}

interface CellState {
  alpha: number;
  lastActive: number;
}

interface PulseWave {
  x: number;
  y: number;
  startTime: number;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleaned = hex.replace("#", "").trim();
  if (cleaned.length === 3) {
    return {
      r: parseInt(cleaned[0] + cleaned[0], 16),
      g: parseInt(cleaned[1] + cleaned[1], 16),
      b: parseInt(cleaned[2] + cleaned[2], 16),
    };
  }
  if (cleaned.length === 6) {
    return {
      r: parseInt(cleaned.slice(0, 2), 16),
      g: parseInt(cleaned.slice(2, 4), 16),
      b: parseInt(cleaned.slice(4, 6), 16),
    };
  }
  return { r: 255, g: 255, b: 255 };
}

export default function CursorGrid({
  cellSize = 60,
  color = "#ffffff",
  highlight = "area",
  gridStyle = "lines",
  radius = 140,
  holdTime = 400,
  fadeDuration = 800,
  fillOpacity = 0.06,
  gridOpacity = 0.08,
  spotlight = 0.6,
  clickPulse = true,
  className = "",
  children,
}: CursorGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { r, g, b } = hexToRgb(color);
    const activeCells = new Map<string, CellState>();
    const pulses: PulseWave[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const activateAroundPointer = (px: number, py: number, now: number) => {
      if (prefersReducedMotion) return;
      const startCol = Math.max(0, Math.floor((px - radius) / cellSize));
      const endCol = Math.min(
        Math.ceil(width / cellSize),
        Math.floor((px + radius) / cellSize)
      );
      const startRow = Math.max(0, Math.floor((py - radius) / cellSize));
      const endRow = Math.min(
        Math.ceil(height / cellSize),
        Math.floor((py + radius) / cellSize)
      );

      if (highlight === "cell") {
        const col = Math.floor(px / cellSize);
        const row = Math.floor(py / cellSize);
        if (col >= 0 && row >= 0) {
          activeCells.set(`${col},${row}`, { alpha: 1, lastActive: now });
        }
        return;
      }

      for (let row = startRow; row <= endRow; row++) {
        for (let col = startCol; col <= endCol; col++) {
          const cx = col * cellSize + cellSize / 2;
          const cy = row * cellSize + cellSize / 2;
          const dist = Math.hypot(cx - px, cy - py);
          if (dist <= radius) {
            const intensity = 1 - dist / radius;
            const key = `${col},${row}`;
            const existing = activeCells.get(key);
            if (!existing || intensity >= existing.alpha) {
              activeCells.set(key, { alpha: intensity, lastActive: now });
            } else {
              existing.lastActive = now;
            }
          }
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      activateAroundPointer(pointer.x, pointer.y, performance.now());
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!clickPulse || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        startTime: performance.now(),
      });
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    container.addEventListener("pointerdown", onPointerDown, { passive: true });

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Base grid (lines or dots)
      if (gridOpacity > 0) {
        if (gridStyle === "lines") {
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${gridOpacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let x = 0; x <= width; x += cellSize) {
            ctx.moveTo(x + 0.5, 0);
            ctx.lineTo(x + 0.5, height);
          }
          for (let y = 0; y <= height; y += cellSize) {
            ctx.moveTo(0, y + 0.5);
            ctx.lineTo(width, y + 0.5);
          }
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${gridOpacity * 1.5})`;
          for (let x = 0; x <= width; x += cellSize) {
            for (let y = 0; y <= height; y += cellSize) {
              ctx.fillRect(x - 1, y - 1, 2, 2);
            }
          }
        }
      }

      // 2. Spotlight glow under cursor
      if (pointer.active && spotlight > 0 && !prefersReducedMotion) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius * 1.35
        );
        grad.addColorStop(
          0,
          `rgba(${r}, ${g}, ${b}, ${fillOpacity * spotlight * 2.2})`
        );
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Highlighted cells with hold & fade
      for (const [key, cell] of activeCells.entries()) {
        const elapsed = Math.max(0, now - cell.lastActive);
        let currentAlpha = cell.alpha;

        if (elapsed > holdTime) {
          const fadeProgress = (elapsed - holdTime) / Math.max(1, fadeDuration);
          if (fadeProgress >= 1) {
            activeCells.delete(key);
            continue;
          }
          currentAlpha = cell.alpha * (1 - fadeProgress);
        }

        const [colStr, rowStr] = key.split(",");
        const x = Number(colStr) * cellSize;
        const y = Number(rowStr) * cellSize;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillOpacity * currentAlpha * 2.4})`;
        ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(
          0.35,
          gridOpacity * 2.5 * currentAlpha
        )})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
      }

      // 4. Click pulse waves
      const pulseDuration = 700;
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        const elapsed = Math.max(0, now - pulse.startTime);
        if (elapsed >= pulseDuration) {
          pulses.splice(i, 1);
          continue;
        }
        const progress = Math.min(1, Math.max(0, elapsed / pulseDuration));
        const currentRadius = Math.max(0.5, radius * 1.8 * progress);
        const alpha = (1 - progress) * Math.min(0.45, fillOpacity * 4.5);

        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, currentRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
    };
  }, [
    cellSize,
    color,
    highlight,
    gridStyle,
    radius,
    holdTime,
    fadeDuration,
    fillOpacity,
    gridOpacity,
    spotlight,
    clickPulse,
  ]);

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />
      <div className="relative z-[2] h-full w-full">{children}</div>
    </div>
  );
}
