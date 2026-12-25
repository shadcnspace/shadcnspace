"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

const ITEM_HEIGHT = 96;
const RELOCK_DISTANCE = 40;
const RELEASE_DISTANCE = 140;
const SCROLL_PUSH = 1.8;
const MAX_BOOST = 900;

const DEFAULT_WORDS = [
  "Swipe",
  "Slice",
  "Warp",
  "Bend",
  "Twist",
  "Spin",
  "Roll",
  "Flow",
];

type SpinningText05Props = {
  words?: string[];
  speed?: number;
  className?: string;
};

export default function SpinningText05({
  words = DEFAULT_WORDS,
  speed = 36,
  className,
}: SpinningText05Props) {
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(0);
  const [selected, setSelected] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const velocity = useRef(speed);
  const boost = useRef(0);
  const lock = useRef<{ x: number; y: number } | null>(null);
  const step = 360 / words.length;
  const radius = Math.ceil(
    ITEM_HEIGHT / 2 / Math.tan(Math.PI / words.length) + 8,
  );

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const angle = rotateX.get();

    if (selected !== null) {
      const difference =
        ((((-selected * step - angle) % 360) + 540) % 360) - 180;
      velocity.current = 0;
      boost.current = 0;
      rotateX.set(angle + difference * (reduce ? 1 : Math.min(dt * 8, 1)));
      return;
    }

    const cruise = reduce ? 0 : speed;
    velocity.current += (cruise - velocity.current) * Math.min(dt * 6, 1);
    rotateX.set(angle + (velocity.current + boost.current) * dt);
    boost.current *= Math.exp(-dt * 4);
  });

  const release = () => {
    lock.current = null;
    setSelected(null);
  };

  /* React wheel events are passive, so the page would scroll with the wheel. */
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      lock.current = null;
      setSelected(null);
      boost.current = Math.max(
        -MAX_BOOST,
        Math.min(MAX_BOOST, boost.current + event.deltaY * SCROLL_PUSH),
      );
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  const distanceFromLock = (event: PointerEvent) =>
    lock.current
      ? Math.hypot(
          event.clientX - lock.current.x,
          event.clientY - lock.current.y,
        )
      : Infinity;

  const select = (index: number, event: PointerEvent) => {
    if (distanceFromLock(event) < RELOCK_DISTANCE) return;
    lock.current = { x: event.clientX, y: event.clientY };
    setSelected(index);
  };

  return (
    <div className={cn("mx-auto w-full max-w-3xl", className)}>
      <div
        ref={stage}
        onPointerLeave={release}
        onPointerMove={(event) => {
          if (lock.current && distanceFromLock(event) > RELEASE_DISTANCE)
            release();
        }}
        className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-3xl bg-background"
      >
        <div
          className="relative w-full"
          style={{ height: ITEM_HEIGHT, perspective: 900 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ rotateX, transformStyle: "preserve-3d" }}
          >
            {words.map((word, index) => (
              <div
                key={word}
                aria-hidden
                className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-6xl font-black italic leading-none tracking-tight text-foreground sm:text-7xl"
                style={{
                  backfaceVisibility: "hidden",
                  transform: `rotateX(${index * step}deg) translateZ(${radius}px)`,
                }}
              >
                <motion.span
                  className={cn(
                    "pointer-events-auto inline-block px-3 transition-colors hover:cursor-pointer",
                    selected === index && "text-orange-400",
                  )}
                  animate={{ scale: selected === index ? 1.18 : 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  onPointerMove={(event) => select(index, event)}
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </motion.div>
        </div>
        <span className="sr-only">{words.join(", ")}</span>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-background to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background to-transparent" />
      </div>
    </div>
  );
}
