"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Phase = "idle" | "flying" | "sent";
type Puff = { id: number; x: number; y: number; size: number };

const LOOP_RADIUS = 30;
const LOOP_STEPS = 24;
// Heading for the final shot, in degrees (negative climbs)
const EXIT_ANGLE = -14;
const EXIT_DISTANCE = 360;

// One full loop: starts heading right, climbs over the top, and comes back level
const loop = Array.from({ length: LOOP_STEPS + 1 }, (_, step) => {
  const t = (step / LOOP_STEPS) * Math.PI * 2;
  return {
    x: LOOP_RADIUS * Math.sin(t),
    y: -LOOP_RADIUS * (1 - Math.cos(t)),
    rotate: (-t * 180) / Math.PI,
  };
});

function PaperPlane() {
  return (
    // The drawing points up and to the right, so tilt it to fly level
    <svg viewBox="0 0 24 24" className="size-5 rotate-23" aria-hidden>
      <path d="M2 11.5 22 3l-5.5 18-5-6.5L2 11.5Z" className="fill-current" />
      <path d="m11.5 14.5 5-6.5-8 5.2" className="fill-current opacity-60" />
    </svg>
  );
}

export default function Button44() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [puffs, setPuffs] = useState<Puff[]>([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const lastPuff = useRef(0);
  const puffId = useRef(0);

  useEffect(() => {
    if (phase !== "sent") return;
    const timer = setTimeout(() => {
      x.set(0);
      y.set(0);
      rotate.set(0);
      setPhase("idle");
    }, 1600);
    return () => clearTimeout(timer);
  }, [phase, x, y, rotate]);

  // Leave a puff of smoke behind the tail while the plane is moving
  useEffect(() => {
    if (phase !== "flying") return;
    return x.on("change", () => {
      const now = performance.now();
      if (now - lastPuff.current < 35) return;
      lastPuff.current = now;
      const angle = (rotate.get() * Math.PI) / 180;
      const id = puffId.current++;
      setPuffs((current) => [
        ...current.slice(-28),
        {
          id,
          x: x.get() - Math.cos(angle) * 11,
          y: y.get() - Math.sin(angle) * 11,
          size: 6 + Math.random() * 6,
        },
      ]);
    });
  }, [phase, x, y, rotate]);

  const send = async () => {
    if (phase !== "idle") return;
    if (reduce) {
      setPhase("sent");
      return;
    }
    setPhase("flying");

    // Drift once around the loop at an even speed
    const loopOptions = { duration: 1.2, ease: "linear", delay: 0.25 } as const;
    await Promise.all([
      animate(x, loop.map((point) => point.x), loopOptions),
      animate(y, loop.map((point) => point.y), loopOptions),
      animate(rotate, loop.map((point) => point.rotate), loopOptions),
    ]);

    // Turn to the exit heading, then shoot straight along it
    await animate(rotate, -360 + EXIT_ANGLE, { duration: 0.12, ease: "easeOut" });
    const radians = (EXIT_ANGLE * Math.PI) / 180;
    const shot = { duration: 0.55, ease: [0.5, 0, 0.9, 0.3] } as const;
    await Promise.all([
      animate(x, Math.cos(radians) * EXIT_DISTANCE, shot),
      animate(y, Math.sin(radians) * EXIT_DISTANCE, shot),
    ]);

    setPhase("sent");
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex h-28 w-40 items-end justify-center pb-2">
        {/* Smoke trail, anchored where the plane starts */}
        <div aria-hidden className="pointer-events-none absolute bottom-7.5 left-12.5 size-0">
          <AnimatePresence>
            {puffs.map((puff) => (
              <motion.span
                key={puff.id}
                className="bg-muted-foreground absolute rounded-full"
                style={{
                  left: puff.x - puff.size / 2,
                  top: puff.y - puff.size / 2,
                  width: puff.size,
                  height: puff.size,
                }}
                initial={{ opacity: 0.45, scale: 0.4 }}
                animate={{ opacity: 0, scale: 2.2 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                onAnimationComplete={() =>
                  setPuffs((current) => current.filter((item) => item.id !== puff.id))
                }
              />
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {phase === "sent" ? (
            <motion.p
              key="sent"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-foreground flex h-11 items-center gap-2 text-sm font-medium"
              role="status"
            >
              <CheckIcon className="size-4" />
              Sent
            </motion.p>
          ) : (
            <motion.button
              key="send"
              type="button"
              onClick={send}
              disabled={phase !== "idle"}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="focus-visible:ring-ring/50 relative flex h-11 w-32 cursor-pointer items-center gap-2.5 rounded-full pl-6 text-sm font-semibold outline-none focus-visible:ring-3 disabled:cursor-default"
            >
              <motion.span
                aria-hidden
                className="bg-foreground absolute inset-0 rounded-full"
                animate={phase === "flying" ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: phase === "flying" ? 0.1 : 0 }}
              />
              <motion.span
                style={{ x, y, rotate }}
                className={cn(
                  "relative z-10 flex transition-colors duration-300",
                  phase === "flying" ? "text-foreground" : "text-background",
                )}
              >
                <PaperPlane />
              </motion.span>
              <motion.span
                className="text-background relative"
                animate={phase === "flying" ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.18 }}
              >
                Send
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <p className="text-muted-foreground max-w-56 text-center text-xs">
        One button, one sheet of paper. Press it again when it lands.
      </p>
    </div>
  );
}
