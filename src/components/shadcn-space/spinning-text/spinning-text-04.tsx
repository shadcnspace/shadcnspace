"use client";

import { useMemo, useRef, type PointerEvent } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const VIEW = 260;
const START_RADIUS = 300;
const END_RADIUS = 4;
const SHRINK_PER_TURN = 0.6;
const LETTER_SCALE = 0.13;
const ADVANCE = 0.75;
const MAX_SPEED = 720;

type SpinningText04Props = {
  text?: string;
  duration?: number;
  className?: string;
};

export default function SpinningText04({
  text = "Shadcn Space ",
  duration = 40,
  className,
}: SpinningText04Props) {
  const reduce = useReducedMotion();
  const spinRef = useRef<SVGGElement>(null);
  const state = useRef({
    angle: 0,
    dir: 1,
    extra: 0,
    dragging: false,
    last: 0,
    lastTime: 0,
  });

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const current = state.current;
    if (!reduce) {
      current.angle += ((current.dir * 360) / duration + current.extra) * dt;
      if (!current.dragging) current.extra *= Math.exp(-dt * 1.5);
    }
    spinRef.current?.setAttribute(
      "transform",
      `rotate(${current.angle.toFixed(2)})`,
    );
  });

  const letters = useMemo(() => {
    const growth = -Math.log(SHRINK_PER_TURN) / (2 * Math.PI);
    const step = (LETTER_SCALE * ADVANCE) / Math.sqrt(1 + growth * growth);
    const chars = Array.from(text);
    const result: {
      char: string;
      x: number;
      y: number;
      angle: number;
      size: number;
    }[] = [];
    for (let i = 0; ; i++) {
      const theta = i * step;
      const radius = START_RADIUS * Math.exp(-growth * theta);
      if (radius < END_RADIUS) break;
      const char = chars[i % chars.length];
      if (char.trim() === "") continue;
      result.push({
        char,
        x: Math.round(radius * Math.cos(theta) * 100) / 100,
        y: Math.round(radius * Math.sin(theta) * 100) / 100,
        angle: Math.round(((theta * 180) / Math.PI + 90) * 100) / 100,
        size: Math.round(radius * LETTER_SCALE * 100) / 100,
      });
    }
    return result;
  }, [text]);

  const pointerAngle = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return (
      (Math.atan2(
        event.clientY - (rect.top + rect.height / 2),
        event.clientX - (rect.left + rect.width / 2),
      ) *
        180) /
      Math.PI
    );
  };

  const handleDown = (event: PointerEvent<SVGSVGElement>) => {
    if (reduce) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const current = state.current;
    current.dragging = true;
    current.last = pointerAngle(event);
    current.lastTime = performance.now();
  };

  const handleMove = (event: PointerEvent<SVGSVGElement>) => {
    const current = state.current;
    if (!current.dragging) return;
    const now = performance.now();
    const next = pointerAngle(event);
    let delta = next - current.last;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    const dt = Math.max(now - current.lastTime, 1) / 1000;
    current.angle += delta;
    current.extra = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, delta / dt));
    current.last = next;
    current.lastTime = now;
  };

  const handleUp = () => {
    const current = state.current;
    current.dragging = false;
    if (Math.abs(current.extra) > 20) current.dir = Math.sign(current.extra);
  };

  return (
    <div className={cn("mx-auto w-full max-w-xl", className)}>
      <div className="aspect-square w-full overflow-hidden rounded-3xl bg-background">
        <svg
          viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}
          preserveAspectRatio="xMidYMid slice"
          className="size-full touch-none cursor-grab active:cursor-grabbing"
          role="img"
          aria-label={`${text.trim()} spiral`}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
        >
          <g ref={spinRef}>
            {letters.map((letter, i) => (
              <text
                key={i}
                x={letter.x}
                y={letter.y}
                fontSize={letter.size}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${letter.angle} ${letter.x} ${letter.y})`}
                className="fill-foreground font-black"
              >
                {letter.char}
              </text>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
