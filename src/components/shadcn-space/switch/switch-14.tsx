"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type BedsideLampProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
};

const W = 300;
const H = 230;
const HINGE = { x: 150, y: 124 };
const ANCHOR = { x: 33, y: 5 };
const CORD = 46;
const FLOOR = 202;
const POSE = { off: { a: 9, y: 6 }, on: { a: 0, y: -4 } };
const SHADE = "M-27 -66Q0 -69 27 -66L38 4Q0 10 -38 4Z";
const FLICKER = {
  opacity: [0, 0.9, 0.15, 1, 0.4, 1],
  transition: { duration: 0.8, times: [0, 0.12, 0.24, 0.38, 0.52, 0.66] },
};

export default function BedsideLamp({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label = "Bedside lamp",
}: BedsideLampProps) {
  const reduce = useReducedMotion() ?? false;
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const id = useId();
  const switchId = `${id}-switch`;

  const svgRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const cordRef = useRef<SVGPathElement>(null);
  const beadRef = useRef<SVGGElement>(null);
  const live = useRef({
    on,
    reduce,
    a: on ? POSE.on.a : POSE.off.a,
    va: 0,
    y: on ? POSE.on.y : POSE.off.y,
    vy: 0,
    bead: { x: 0, y: 0, vx: 0, vy: 0 },
    drag: null as { x: number; y: number } | null,
    moved: false,
  });

  const anchor = () => {
    const s = live.current;
    const r = (s.a * Math.PI) / 180;
    return {
      x: HINGE.x + ANCHOR.x * Math.cos(r) - ANCHOR.y * Math.sin(r),
      y: HINGE.y + s.y + ANCHOR.x * Math.sin(r) + ANCHOR.y * Math.cos(r),
    };
  };

  const setOn = (next: boolean) => {
    if (checked === undefined) setInner(next);
    onCheckedChange?.(next);
    if (next && !reduce) live.current.vy -= 3.2;
  };

  const tug = () => {
    setOn(!live.current.on);
    live.current.bead.vy += 6;
  };

  useEffect(() => {
    live.current.on = on;
    live.current.reduce = reduce;
  }, [on, reduce]);

  useEffect(() => {
    const s = live.current;
    const start = anchor();
    s.bead.x = start.x + 14;
    s.bead.y = start.y + CORD - 4;
    let raf = 0;

    const frame = (t: number) => {
      const pose = s.on ? POSE.on : POSE.off;
      const breathe = s.on || s.reduce ? 0 : Math.sin(t / 900) * 1.4;
      if (s.reduce) {
        s.a = pose.a;
        s.y = pose.y;
      } else {
        s.va = (s.va + (pose.a + breathe - s.a) * 0.03) * (s.on ? 0.84 : 0.9);
        s.a += s.va;
        s.vy = (s.vy + (pose.y + breathe * 0.6 - s.y) * 0.05) * 0.84;
        s.y += s.vy;
      }
      headRef.current?.setAttribute(
        "transform",
        `translate(${HINGE.x} ${HINGE.y + s.y}) rotate(${s.a})`,
      );

      const p = anchor();
      const b = s.bead;
      if (!s.drag) {
        b.vy = (b.vy + 0.4) * 0.96;
        b.vx *= 0.96;
        b.x += b.vx;
        b.y += b.vy;
        const dx = b.x - p.x;
        const dy = b.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d > CORD) {
          const ex = (d - CORD) / d;
          b.x -= dx * ex * 0.6;
          b.y -= dy * ex * 0.6;
          b.vx -= dx * ex * 0.25;
          b.vy -= dy * ex * 0.25;
        }
        if (b.y > FLOOR) {
          b.y = FLOOR;
          b.vy *= -0.3;
        }
      }
      cordRef.current?.setAttribute(
        "d",
        `M${p.x} ${p.y}Q${(p.x + b.x) / 2 + 3} ${(p.y + b.y) / 2 + 3} ${b.x} ${b.y - 4}`,
      );
      beadRef.current?.setAttribute("transform", `translate(${b.x} ${b.y})`);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toScene = (e: React.PointerEvent) => {
    const box = svgRef.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0 };
    return {
      x: ((e.clientX - box.left) * W) / box.width,
      y: ((e.clientY - box.top) * H) / box.height,
    };
  };

  const grab = (e: React.PointerEvent<SVGGElement>) => {
    live.current.drag = toScene(e);
    live.current.moved = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const pull = (e: React.PointerEvent<SVGGElement>) => {
    const s = live.current;
    if (!s.drag) return;
    const q = toScene(e);
    const p = anchor();
    if (Math.hypot(q.x - s.drag.x, q.y - s.drag.y) > 3) s.moved = true;
    let dx = q.x - p.x;
    let dy = Math.max(8, q.y - p.y);
    const d = Math.hypot(dx, dy);
    const max = CORD + 34;
    if (d > max) {
      dx *= max / d;
      dy *= max / d;
    }
    s.bead = { x: p.x + dx, y: Math.min(FLOOR + 2, p.y + dy), vx: 0, vy: 0 };
  };

  const release = () => {
    const s = live.current;
    if (!s.drag) return;
    s.drag = null;
    if (!s.moved) return tug();
    const p = anchor();
    if (Math.hypot(s.bead.x - p.x, s.bead.y - p.y) > CORD + 12) setOn(!s.on);
  };

  return (
    <Card className="w-full max-w-xs gap-0 overflow-hidden rounded-3xl border border-border p-0 ring-0">
      <div className="relative bg-gray-950">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
          className="block h-auto w-full touch-none"
        >
          <defs>
            <radialGradient
              id={`${id}room`}
              cx="0.5"
              cy="0.55"
              r="0.6"
              className="text-amber-300"
            >
              <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id={`${id}down`}
              x2="0"
              y2="1"
              className="text-amber-300"
            >
              <stop offset="0" stopColor="currentColor" stopOpacity="0.5" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id={`${id}up`}
              x1="0"
              y1="1"
              x2="0"
              y2="0"
              className="text-amber-300"
            >
              <stop offset="0" stopColor="currentColor" stopOpacity="0.35" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${id}inner`} x1="0" y1="1" x2="0" y2="0">
              <stop
                offset="0"
                stopColor="currentColor"
                stopOpacity="0.9"
                className="text-amber-300"
              />
              <stop
                offset="1"
                stopColor="currentColor"
                stopOpacity="0.35"
                className="text-orange-400"
              />
            </linearGradient>
            <linearGradient
              id={`${id}side`}
              x2="1"
              y2="0"
              className="text-gray-950"
            >
              <stop offset="0" stopColor="currentColor" stopOpacity="0" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.35" />
            </linearGradient>
            <radialGradient id={`${id}pool`} className="text-amber-300">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.6" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <filter
              id={`${id}soft`}
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
            >
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          <Lit on={on} reduce={reduce}>
            <rect width={W} height={H} fill={`url(#${id}room)`} />
            <ellipse
              cx="150"
              cy="207"
              rx="92"
              ry="9"
              fill={`url(#${id}pool)`}
            />
          </Lit>
          <line
            x1="0"
            y1="206.5"
            x2={W}
            y2="206.5"
            strokeWidth="1.5"
            className="stroke-muted-foreground/30"
          />
          <path
            d="M126 206c0-9 10-13 24-13s24 4 24 13Z"
            className="fill-muted-foreground/85"
          />
          <rect
            x="147.5"
            y="120"
            width="5"
            height="76"
            rx="2.5"
            className="fill-muted-foreground/85"
          />

          <g
            ref={headRef}
            transform={`translate(${HINGE.x} ${HINGE.y}) rotate(${POSE.off.a})`}
          >
            <Lit on={on} reduce={reduce}>
              <polygon
                points="-40,8 40,8 92,80 -92,80"
                fill={`url(#${id}down)`}
                filter={`url(#${id}soft)`}
              />
              <polygon
                points="-28,-66 28,-66 46,-110 -46,-110"
                fill={`url(#${id}up)`}
                filter={`url(#${id}soft)`}
              />
            </Lit>
            <path d={SHADE} className="fill-gray-950" />
            <path d={SHADE} className="fill-muted-foreground/60" />
            <Lit on={on} reduce={reduce} level={0.55}>
              <path d={SHADE} fill={`url(#${id}inner)`} />
            </Lit>
            <path d={SHADE} fill={`url(#${id}side)`} />
            <ellipse
              cx="0"
              cy="-66"
              rx="27"
              ry="3"
              className="fill-muted-foreground/75"
            />
            <ellipse
              cx="0"
              cy="4.5"
              rx="38"
              ry="4"
              className="fill-muted-foreground/75"
            />
            <Lit on={on} reduce={reduce}>
              <ellipse
                cx="0"
                cy="6"
                rx="30"
                ry="4"
                className="fill-amber-300"
              />
            </Lit>
            <Face on={on} reduce={reduce} />
          </g>

          {!on &&
            ["z", "z", "Z"].map((letter, i) => (
              <motion.text
                key={i}
                x={178 + i * 8}
                y={58 - i * 10}
                className="fill-muted-foreground text-xs font-bold"
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={
                  reduce
                    ? { opacity: 0.8 }
                    : { opacity: [0, 1, 0], x: [0, 10], y: [0, -24] }
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i,
                  ease: "easeOut",
                }}
              >
                {letter}
              </motion.text>
            ))}

          <path
            ref={cordRef}
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="stroke-muted-foreground/75"
          />
          <g
            ref={beadRef}
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={grab}
            onPointerMove={pull}
            onPointerUp={release}
            onPointerCancel={release}
          >
            <circle r="18" className="fill-transparent" />
            <circle
              r="4.5"
              className={cn(
                "transition-colors duration-500",
                on ? "fill-amber-300" : "fill-muted-foreground/80",
              )}
            />
          </g>
        </svg>
        <span
          className={cn(
            "pointer-events-none absolute bottom-3 left-4 text-xs text-muted-foreground transition-opacity duration-500",
            on && "opacity-0",
          )}
        >
          Pull the cord
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <Label htmlFor={switchId} className="text-sm font-semibold">
            {label}
          </Label>
          <span className="text-xs text-muted-foreground">
            {on ? "On, wide awake" : "Off, sleeping"}
          </span>
        </div>
        <Switch
          id={switchId}
          checked={on}
          onCheckedChange={(next) => setOn(next)}
          className="hover:cursor-pointer data-checked:bg-amber-300"
        />
      </div>
    </Card>
  );
}

function Lit({
  on,
  reduce,
  level = 1,
  children,
}: {
  on: boolean;
  reduce: boolean;
  level?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.g
      initial={false}
      animate={
        on
          ? reduce
            ? { opacity: level }
            : { opacity: FLICKER.opacity.map((o) => o * level) }
          : { opacity: 0 }
      }
      transition={
        on && !reduce
          ? { ...FLICKER.transition, delay: 0.1 }
          : { duration: 0.5 }
      }
    >
      {children}
    </motion.g>
  );
}

function Face({ on, reduce }: { on: boolean; reduce: boolean }) {
  return (
    <g
      fill="none"
      strokeWidth="2.6"
      strokeLinecap="round"
      className="stroke-gray-950"
    >
      <motion.g
        initial={false}
        animate={{ opacity: on ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <path d="M-16 -30q4 4 8 0" />
        <path d="M8 -30q4 4 8 0" />
        <path d="M-4 -21q4 3 8 0" />
      </motion.g>
      <motion.g
        initial={false}
        animate={{ opacity: on ? 1 : 0 }}
        transition={{ duration: 0.25, delay: on ? 0.25 : 0 }}
      >
        <motion.g
          className="fill-gray-950"
          stroke="none"
          style={{ transformBox: "fill-box", originX: 0.5, originY: 0.5 }}
          animate={on && !reduce ? { scaleY: [1, 1, 0.1, 1] } : { scaleY: 1 }}
          transition={
            on && !reduce
              ? {
                  duration: 3.6,
                  times: [0, 0.92, 0.96, 1],
                  repeat: Infinity,
                  delay: 1.4,
                }
              : { duration: 0.2 }
          }
        >
          <ellipse cx="-12" cy="-31" rx="3.4" ry="4.2" />
          <ellipse cx="12" cy="-31" rx="3.4" ry="4.2" />
        </motion.g>
        <path d="M-6 -22q6 6 12 0" />
      </motion.g>
      <ellipse
        cx="-21"
        cy="-22"
        rx="4.5"
        ry="2.5"
        stroke="none"
        className="fill-orange-400/45"
      />
      <ellipse
        cx="21"
        cy="-22"
        rx="4.5"
        ry="2.5"
        stroke="none"
        className="fill-orange-400/45"
      />
    </g>
  );
}
