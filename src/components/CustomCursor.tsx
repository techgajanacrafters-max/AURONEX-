"use client";

import { useEffect, useRef } from "react";

type CursorMode = "default" | "button" | "link" | "media" | "text";

export default function CustomCursor() {
  const sensorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<SVGSVGElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || !canHover || reducedMotion) {
      return;
    }

    const sensor = sensorRef.current;
    const dot = dotRef.current;
    const corners = cornersRef.current;
    const ring = ringRef.current;
    const arc = arcRef.current;
    const pulse = pulseRef.current;

    if (!sensor || !dot || !corners || !ring || !arc || !pulse) return;

    let mouseX = -100;
    let mouseY = -100;
    let frameX = -100;
    let frameY = -100;
    let visible = false;
    let pressed = false;
    let mode: CursorMode = "default";
    let onDarkSurface = false;
    let rafId = 0;
    let pulseTimer: number | null = null;

    const updateVisualState = () => {
      if (!visible || mode === "text") {
        sensor.style.opacity = "0";
        dot.style.opacity = "0";
        return;
      }

      sensor.style.opacity = "1";
      dot.style.opacity = "1";

      let size = 30;
      let cornerRotate = 0;
      let cornerColor = onDarkSurface
        ? "rgba(255, 255, 255, 0.78)"
        : "rgba(7, 20, 41, 0.72)";
      let ringStroke = onDarkSurface
        ? "rgba(15, 165, 233, 0.45)"
        : "rgba(9, 119, 210, 0.35)";
      let fillBg = "transparent";
      let arcColor = "#0FA5E9";
      let dotColor = onDarkSurface ? "#0FA5E9" : "#0977D2";
      let dotScale = 1;

      if (mode === "button") {
        size = 36;
        cornerColor = "#0FA5E9";
        ringStroke = "#0977D2";
        fillBg = "rgba(9, 119, 210, 0.12)";
        arcColor = "#0FA5E9";
        dotColor = "#0FA5E9";
        dotScale = 1.25;
      } else if (mode === "link") {
        size = 34;
        cornerRotate = 45;
        cornerColor = "#0FA5E9";
        ringStroke = "#0FA5E9";
        fillBg = "rgba(15, 165, 233, 0.08)";
        dotColor = "#0FA5E9";
        dotScale = 1.15;
      } else if (mode === "media") {
        size = 40;
        cornerColor = onDarkSurface ? "#0FA5E9" : "#0977D2";
        ringStroke = onDarkSurface
          ? "rgba(15, 165, 233, 0.65)"
          : "rgba(9, 119, 210, 0.55)";
        fillBg = "rgba(9, 119, 210, 0.06)";
        arcColor = onDarkSurface ? "#FFFFFF" : "#0977D2";
        dotScale = 0.9;
      }

      const pressScale = pressed ? 0.85 : 1;
      sensor.style.width = `${size}px`;
      sensor.style.height = `${size}px`;
      sensor.style.backgroundColor = fillBg;
      sensor.dataset.scale = String(pressScale);

      corners.style.color = cornerColor;
      corners.style.transform = `rotate(${cornerRotate}deg)`;
      ring.style.stroke = ringStroke;
      arc.style.stroke = arcColor;

      if (mode === "media") {
        arc.classList.remove("animate-sensor-slow");
        arc.classList.add("animate-sensor-scan");
      } else {
        arc.classList.remove("animate-sensor-scan");
        arc.classList.add("animate-sensor-slow");
      }

      dot.style.backgroundColor = dotColor;
      dot.dataset.scale = String(dotScale * (pressed ? 0.8 : 1));
    };

    const detectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        mode = "default";
        onDarkSurface = false;
        return;
      }

      onDarkSurface = Boolean(
        target.closest(
          'header, footer, [class*="bg-[#071429]"], [class*="from-[#071429]"]'
        )
      );

      if (
        target.closest(
          'input:not([type="submit"]):not([type="button"]), textarea, select, [contenteditable="true"]'
        )
      ) {
        mode = "text";
      } else if (
        target.closest(
          'button, [role="button"], input[type="submit"], a[class*="bg-gradient"]'
        )
      ) {
        mode = "button";
      } else if (target.closest("a, label[for]")) {
        mode = "link";
      } else if (target.closest("article, img, .group")) {
        mode = "media";
      } else {
        mode = "default";
      }
    };

    const triggerPulse = () => {
      pulse.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0.6)`;
      pulse.style.opacity = "0.75";
      // Force reflow for clean restart
      void pulse.offsetWidth;
      pulse.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1.65)`;
      pulse.style.opacity = "0";

      if (pulseTimer !== null) window.clearTimeout(pulseTimer);
      pulseTimer = window.setTimeout(() => {
        pulse.style.opacity = "0";
      }, 280);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        frameX = mouseX;
        frameY = mouseY;
        document.documentElement.classList.add("has-custom-cursor");
      }

      detectTarget(e.target);
      updateVisualState();
    };

    const onMouseDown = () => {
      pressed = true;
      updateVisualState();
      if (visible && mode !== "text") {
        triggerPulse();
      }
    };

    const onMouseUp = () => {
      pressed = false;
      updateVisualState();
    };

    const onMouseLeaveWindow = () => {
      visible = false;
      updateVisualState();
    };

    const render = () => {
      frameX += (mouseX - frameX) * 0.22;
      frameY += (mouseY - frameY) * 0.22;

      const sensorScale = sensor.dataset.scale || "1";
      const dotScale = dot.dataset.scale || "1";

      sensor.style.transform = `translate3d(${frameX}px, ${frameY}px, 0) translate(-50%, -50%) scale(${sensorScale})`;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow, {
      passive: true,
    });

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      if (pulseTimer !== null) window.clearTimeout(pulseTimer);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
    >
      {/* Click Pulse Ring */}
      <div
        ref={pulseRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-[#0FA5E9] opacity-0 transition-[transform,opacity] duration-300 ease-out will-change-transform"
      />

      {/* Precision Sensor Frame + Circular Ring + Rotating Scan Arc + 4 Corner Markers */}
      <div
        ref={sensorRef}
        className="fixed left-0 top-0 rounded-full opacity-0 transition-[width,height,background-color,opacity] duration-200 ease-out will-change-transform"
        style={{ width: 30, height: 30 }}
      >
        <svg
          ref={cornersRef}
          viewBox="0 0 36 36"
          fill="none"
          className="h-full w-full transition-transform duration-200 ease-out"
        >
          {/* Thin circular sensor ring */}
          <circle
            ref={ringRef}
            cx="18"
            cy="18"
            r="12"
            strokeWidth="1.2"
          />

          {/* Subtle rotating scanner arc */}
          <circle
            ref={arcRef}
            cx="18"
            cy="18"
            r="12"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="12 64"
            className="origin-center animate-sensor-slow"
          />

          {/* Four subtle technical corner markers */}
          <path
            d="M4 9V5.5C4 4.67 4.67 4 5.5 4H9"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M27 4H30.5C31.33 4 32 4.67 32 5.5V9"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M32 27V30.5C32 31.33 31.33 32 30.5 32H27"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M9 32H5.5C4.67 32 4 31.33 4 30.5V27"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Central Precision Blue Indicator */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#0977D2] opacity-0 transition-[opacity,background-color] duration-150 ease-out will-change-transform"
      />
    </div>
  );
}
