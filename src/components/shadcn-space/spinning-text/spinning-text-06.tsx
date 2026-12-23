"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const STRIPS = 12;
const TRAVEL = 360;

type Word = { label: string; color: string };

const DEFAULT_WORDS: Word[] = [
  { label: "Swipe", color: "text-orange-400" },
  { label: "Smear", color: "text-amber-300" },
  { label: "Stretch", color: "text-teal-400" },
  { label: "Slice", color: "text-sky-400" },
  { label: "Vanish", color: "text-blue-500" },
];

type StripProps = {
  index: number;
  word: Word;
  reduce: boolean | null;
};

function Strip({ index, word, reduce }: StripProps) {
  const weight = 1 - (index / (STRIPS - 1)) * 0.8;
  const top = (index / STRIPS) * 100;
  const bottom = 100 - ((index + 1) / STRIPS) * 100;
  const distance = Math.round(TRAVEL * weight);

  return (
    <motion.span
      aria-hidden
      className={cn("col-start-1 row-start-1 block select-none", word.color)}
      style={{
        clipPath: `inset(${top - 0.3}% -60% ${bottom - 0.3}% -60%)`,
        transformOrigin: "left center",
      }}
      initial={
        reduce
          ? false
          : { x: -distance, skewX: -40, scaleX: 1.5, scaleY: 0.4, opacity: 0 }
      }
      animate={{ x: 0, skewX: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
      exit={
        reduce
          ? undefined
          : { x: distance, skewX: 40, scaleX: 1.5, scaleY: 0.4, opacity: 0 }
      }
      transition={{
        duration: reduce ? 0 : 0.7,
        delay: reduce ? 0 : (STRIPS - 1 - index) * 0.025,
        ease: [0.65, 0, 0.35, 1],
      }}
    >
      {word.label}
    </motion.span>
  );
}

type SpinningText06Props = {
  words?: Word[];
  interval?: number;
  className?: string;
};

export default function SpinningText06({
  words = DEFAULT_WORDS,
  interval = 2600,
  className,
}: SpinningText06Props) {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((value) => (value + 1) % words.length),
      interval,
    );
    return () => clearInterval(timer);
  }, [words.length, interval]);

  const word = words[current];

  return (
    <div className={cn("mx-auto w-full max-w-3xl", className)}>
      <div className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-3xl bg-background">
        <span className="sr-only" aria-live="polite">
          {word.label}
        </span>
        <div className="-rotate-3 text-7xl font-black leading-none tracking-tight sm:text-9xl">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={word.label}
              className="grid"
              style={{ gridArea: "1 / 1" }}
            >
              {Array.from({ length: STRIPS }, (_, index) => (
                <Strip key={index} index={index} word={word} reduce={reduce} />
              ))}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
