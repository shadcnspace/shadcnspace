"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TEXT = "Good branding fades into the background. People only notice how it makes them feel.";
const words = TEXT.split(" ");
const highlights: Record<string, string> = { branding: "underline decoration-orange-400 underline-offset-4", "feel.": "underline decoration-orange-400 underline-offset-4" };
const STEP = 0.11;
const FLIGHT = 1.1;
const TRAIL = [
  { delay: 0, opacity: 1 },
  { delay: 0.06, opacity: 0.4 },
  { delay: 0.12, opacity: 0.18 },
];

type Phase = "idle" | "stream" | "done";

type Flight = {
  word: string;
  left: number;
  top: number;
  dx: number;
  dy: number;
};

const bezier = (start: number, control: number, end: number, t: number) =>
  (1 - t) ** 2 * start + 2 * (1 - t) * t * control + t ** 2 * end;

/* One flying word. A single progress value drives the whole curve, so the motion stays smooth. */
const FlyingWord = ({ flight, index, delay, opacity }: { flight: Flight; index: number; delay: number; opacity: number }) => {
  const progress = useMotionValue(0);
  const x = useTransform(progress, (t) => bezier(0, flight.dx / 2 + 30, flight.dx, t));
  const y = useTransform(progress, (t) => bezier(0, Math.min(0, flight.dy) - 64, flight.dy, t));
  const rotate = useTransform(progress, [0, 0.5, 1], [0, -10, 14]);
  const scale = useTransform(progress, [0, 0.55, 1], [1, 0.95, 0.12]);
  const fade = useTransform(progress, [0, 0.06, 0.9, 1], [0, opacity, opacity, 0]);

  useEffect(() => {
    const controls = animate(progress, 1, { delay: index * STEP + delay, duration: FLIGHT, ease: [0.45, 0, 0.2, 1] });
    return () => controls.stop();
  }, [progress, index, delay]);

  return (
    <motion.span
      className="absolute font-medium whitespace-nowrap text-orange-400"
      style={{ left: flight.left, top: flight.top, x, y, rotate, scale, opacity: fade }}
    >
      {flight.word}
    </motion.span>
  );
};

const CopyStreamButton = () => {
  const reduce = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<Phase>("idle");
  const [flights, setFlights] = useState<Flight[]>([]);
  const textRef = useRef<HTMLParagraphElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const copy = async () => {
    if (phase !== "idle") return;
    try {
      await navigator.clipboard.writeText(TEXT);
    } catch {
      // The clipboard can be blocked, the animation still plays.
    }

    if (reduce || !textRef.current || !targetRef.current) {
      setPhase("done");
      timers.current.push(setTimeout(() => setPhase("idle"), 2000));
      return;
    }

    const area = textRef.current.getBoundingClientRect();
    const target = targetRef.current.getBoundingClientRect();
    const endX = target.left + target.width / 2 - area.left;
    const endY = target.top + target.height / 2 - area.top;

    const next = words.map((word, index) => {
      const box = wordRefs.current[index]?.getBoundingClientRect();
      const left = box ? box.left - area.left : 0;
      const top = box ? box.top - area.top : 0;
      const halfW = box ? box.width / 2 : 0;
      const halfH = box ? box.height / 2 : 0;
      return { word, left, top, dx: endX - halfW - left, dy: endY - halfH - top };
    });

    const total = (words.length - 1) * STEP + FLIGHT + 0.12;
    setFlights(next);
    setPhase("stream");
    timers.current.push(
      setTimeout(() => {
        setFlights([]);
        setPhase("done");
      }, total * 1000),
      setTimeout(() => setPhase("idle"), total * 1000 + 2600),
    );
  };

  return (
    <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card p-5 sm:p-6">
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-br from-orange-400/10 via-transparent to-transparent" />

      <div className="relative flex items-center gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <span className="w-fit rounded-full bg-orange-400/15 px-3 py-1 text-xs font-medium text-orange-400">Brand line</span>
          <p ref={textRef} className="relative text-xl leading-snug font-medium text-foreground">
            {words.map((word, index) => (
              <span key={index}>
                <motion.span
                  ref={(element) => {
                    wordRefs.current[index] = element;
                  }}
                  animate={{ opacity: phase === "stream" ? 0.12 : 1 }}
                  transition={{ delay: phase === "stream" ? index * STEP : phase === "done" ? index * 0.05 : 0, duration: 0.3 }}
                >
                  <span className={highlights[word]}>{word}</span>
                </motion.span>{" "}
              </span>
            ))}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0">
              {flights.flatMap((flight, index) =>
                TRAIL.map(({ delay, opacity }) => <FlyingWord key={`${index}-${delay}`} flight={flight} index={index} delay={delay} opacity={opacity} />),
              )}
            </span>
          </p>
        </div>

        <motion.span
          ref={targetRef}
          className="relative flex shrink-0"
          animate={phase === "stream" && !reduce ? { scale: [1, 1.12, 1] } : { scale: 1 }}
          transition={phase === "stream" ? { duration: 0.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
        >
          {phase === "stream" && !reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-orange-400/40"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <Button
            type="button"
            size="icon-lg"
            onClick={copy}
            aria-label={phase === "done" ? "Copied" : "Copy text"}
            className={cn(
              "relative size-14 cursor-pointer rounded-2xl border-0 transition-colors duration-300",
              phase === "done" ? "bg-foreground text-background hover:bg-foreground" : "bg-orange-400 text-gray-950 hover:bg-orange-400/90",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={phase === "done" ? "done" : "idle"}
                initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {phase === "done" ? <Check aria-hidden="true" className="size-6" /> : <Copy aria-hidden="true" className="size-6" />}
              </motion.span>
            </AnimatePresence>
          </Button>
        </motion.span>
      </div>
      <span className="sr-only" aria-live="polite">
        {phase === "done" ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
};

export default CopyStreamButton;
