"use client";

import { useRef, type PointerEvent } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface TextGlobeProps {
  /** One line of text for each band that wraps around the globe, from top to bottom. */
  bands: string[];
  /** Width and height in px. */
  size?: number;
  /** Seconds for one turn of the middle band. */
  duration?: number;
  /** Tilt of the globe toward the viewer in degrees. */
  tilt?: number;
  /** Letter size in px. */
  fontSize?: number;
  /** Index of the band that is drawn in the accent colour. */
  accentBand?: number;
  pauseOnHover?: boolean;
  /** Let the visitor spin the globe by dragging it. */
  draggable?: boolean;
  /** Accessible name. Falls back to the band text. */
  ariaLabel?: string;
  /** The accent colour comes from the text colour, for example text-primary. */
  className?: string;
}

const holdSpring = { stiffness: 60, damping: 18 } as const;

interface BandProps {
  text: string;
  latitude: number;
  radius: number;
  fontSize: number;
  speed: number;
  hold: MotionValue<number>;
  reduce: boolean;
  accent: boolean;
}

const Band = ({
  text,
  latitude,
  radius,
  fontSize,
  speed,
  hold,
  reduce,
  accent,
}: BandProps) => {
  const angle = useMotionValue(0);
  const ringRadius = radius * Math.cos((latitude * Math.PI) / 180);
  const height =
    Math.round(radius * Math.sin((latitude * Math.PI) / 180) * 100) / 100;
  const advance = fontSize * 0.68;
  const repeats = Math.max(
    1,
    Math.round((2 * Math.PI * ringRadius) / (advance * text.length)),
  );
  const letters = text.repeat(repeats).split("");
  const step = 360 / letters.length;

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    angle.set(angle.get() + speed * (delta / 1000) * hold.get());
  });

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 size-0"
      style={{ y: -height, rotateY: angle, transformStyle: "preserve-3d" }}
    >
      {letters.map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={cn(
            "absolute top-0 left-0 font-medium whitespace-pre",
            accent ? "text-current" : "text-foreground",
          )}
          style={{
            fontSize,
            lineHeight: 1,
            backfaceVisibility: "hidden",
            transform: `translate(-50%, -50%) rotateY(${index * step}deg) translateZ(${ringRadius}px) rotateX(${latitude}deg)`,
          }}
        >
          {letter}
        </span>
      ))}
    </motion.div>
  );
};

export const TextGlobe = ({
  bands,
  size = 256,
  duration = 24,
  tilt = 12,
  fontSize = 14,
  accentBand,
  pauseOnHover = true,
  draggable = true,
  ariaLabel,
  className,
}: TextGlobeProps) => {
  const reduce = useReducedMotion() ?? false;
  const hold = useSpring(1, holdSpring);
  const turn = useMotionValue(0);
  const drag = useRef<{ x: number; at: number; velocity: number } | null>(null);

  const radius = size / 2 - fontSize * 0.9;
  const count = bands.length;
  const spread = count > 1 ? Math.min(30, 96 / (count - 1)) : 0;
  const middle = accentBand ?? Math.floor((count - 1) / 2);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    turn.stop();
    drag.current = { x: event.clientX, at: event.timeStamp, velocity: 0 };
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.x;
    const dt = Math.max(1, event.timeStamp - state.at);
    state.velocity = (dx * 0.5) / (dt / 1000);
    turn.set(turn.get() + dx * 0.5);
    state.x = event.clientX;
    state.at = event.timeStamp;
  };

  const up = () => {
    const state = drag.current;
    drag.current = null;
    if (state && Math.abs(state.velocity) > 30)
      animate(turn, turn.get() + state.velocity * 0.6, {
        type: "inertia",
        velocity: state.velocity,
        power: 0.4,
        timeConstant: 500,
      });
  };

  return (
    <div
      role="img"
      aria-label={
        ariaLabel ??
        bands
          .join(", ")
          .replace(/\s*[•·]\s*/g, ", ")
          .replace(/,\s*,/g, ",")
      }
      onPointerEnter={() => pauseOnHover && hold.set(0.15)}
      onPointerLeave={() => pauseOnHover && hold.set(1)}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className={cn(
        "relative shrink-0 touch-pan-y select-none text-primary",
        draggable && "cursor-grab active:cursor-grabbing",
        className,
      )}
      style={{ width: size, height: size, perspective: size * 3 }}
    >
      <div
        className="absolute inset-0"
        style={{
          transform: `rotateX(${tilt}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ rotateY: turn, transformStyle: "preserve-3d" }}
        >
          {bands.map((text, index) => (
            <Band
              key={index}
              text={text}
              latitude={(index - (count - 1) / 2) * spread}
              radius={radius}
              fontSize={fontSize}
              speed={
                (360 / duration) *
                (index % 2 === 0 ? 1 : -1) *
                (1 + Math.abs(index - (count - 1) / 2) * 0.18)
              }
              hold={hold}
              reduce={reduce}
              accent={index === middle}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const TextGlobeDemo = () => (
  <div className="max-w-7xl mx-auto xl:px-16 lg:px-8 px-4">
    <div className="flex flex-col items-center gap-6 py-12 text-center">
      <TextGlobe
        bands={[
          "Brand • Identity • Print • ",
          "Packaging • Motion • Web • ",
          "Logo • Systems • Strategy • ",
          "Type • Colour • Layout • ",
          "Story • Craft • Care • ",
        ]}
        size={320}
        fontSize={16}
        className="text-primary"
      />
      <p className="text-xs text-muted-foreground">
        Drag the globe to spin it. It slows down when you hover it.
      </p>
    </div>
  </div>
);

export default TextGlobeDemo;
