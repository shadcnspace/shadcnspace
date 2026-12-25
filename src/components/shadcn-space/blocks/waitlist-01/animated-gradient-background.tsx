"use client";

import { useEffect, useRef } from "react";

const COLORS = [
  { r: 251, g: 146, b: 60 },
  { r: 45, g: 212, b: 191 },
  { r: 239, g: 68, b: 68 },
  { r: 56, g: 189, b: 248 },
];

const CURSOR_GLOW = { r: 251, g: 146, b: 60 };

export const AnimatedGradientBackground = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const cursor = { x: 0, y: 0 };
    const cursorTarget = { x: 0, y: 0 };
    let hoverIntensity = 0;
    let hoverTarget = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      hoverTarget = inside ? 1 : 0;
      if (inside) {
        cursorTarget.x = x;
        cursorTarget.y = y;
      }
    };
    const onWindowLeave = () => {
      hoverTarget = 0;
    };

    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("mouseleave", onWindowLeave);

    const animate = (time: number) => {
      rafRef.current = requestAnimationFrame(animate);

      const t = time * 0.00025;

      cursor.x += (cursorTarget.x - cursor.x) * 0.12;
      cursor.y += (cursorTarget.y - cursor.y) * 0.12;
      hoverIntensity += (hoverTarget - hoverIntensity) * 0.08;

      ctx.clearRect(0, 0, w, h);

      const blur = Math.max(40, Math.min(w, h) * 0.12);
      const angle = (144 + Math.sin(t) * 35) * (Math.PI / 180);
      const cx = w / 2;
      const cy = h / 2;
      const len = Math.hypot(w, h);
      const x0 = cx - (Math.cos(angle) * len) / 2;
      const y0 = cy - (Math.sin(angle) * len) / 2;
      const x1 = cx + (Math.cos(angle) * len) / 2;
      const y1 = cy + (Math.sin(angle) * len) / 2;

      const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
      COLORS.forEach((c, i) => {
        const base = i / (COLORS.length - 1);
        const drift = Math.sin(t * 2.2 + i * 1.7) * 0.18;
        const stop = Math.min(1, Math.max(0, base + drift));
        gradient.addColorStop(stop, `rgba(${c.r},${c.g},${c.b},0.26)`);
      });

      ctx.save();
      ctx.filter = `blur(${blur}px)`;
      ctx.fillStyle = gradient;
      ctx.fillRect(-blur, -blur, w + blur * 2, h + blur * 2);
      ctx.restore();

      if (hoverIntensity > 0.01) {
        const radius = Math.max(w, h) * 0.08;
        const alpha = 0.55 * hoverIntensity;
        const glow = ctx.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, radius);
        glow.addColorStop(0, `rgba(${CURSOR_GLOW.r},${CURSOR_GLOW.g},${CURSOR_GLOW.b},${alpha})`);
        glow.addColorStop(0.6, `rgba(${CURSOR_GLOW.r},${CURSOR_GLOW.g},${CURSOR_GLOW.b},${alpha * 0.3})`);
        glow.addColorStop(1, `rgba(${CURSOR_GLOW.r},${CURSOR_GLOW.g},${CURSOR_GLOW.b},0)`);

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.filter = `blur(${blur * 0.35}px)`;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onWindowLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className ?? "absolute inset-0 z-0 pointer-events-none"}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
};

export default AnimatedGradientBackground;
