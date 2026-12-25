"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { Moment } from "@/components/shadcn-space/blocks/hero-04/data";
import { cn } from "@/lib/utils";

type TimeBarProps = {
  moments: Moment[];
  active: number;
  isPlaying: boolean;
  reduceMotion: boolean;
  // Seconds each moment stays on screen while playing
  duration: number;
  onSelect: (index: number) => void;
};

// A timeline: a dot for each time, joined by a line that is amber up to the one on screen. A ring around that dot fills as its moment passes
const TimeBar = ({
  moments,
  active,
  isPlaying,
  reduceMotion,
  duration,
  onSelect,
}: TimeBarProps) => {
  const isRunning = isPlaying && !reduceMotion;
  const progressPct =
    moments.length > 1 ? (active / (moments.length - 1)) * 100 : 0;

  return (
    <div
      role="group"
      aria-label="Time of day"
      className="relative flex w-full items-start justify-between px-4 md:px-6"
    >
      {/* Track line spanning from the first dot center to the last dot center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-9 left-9 h-px bg-white/30 md:right-11 md:left-11"
      >
        <div
          className="h-full bg-amber-300 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {moments.map((moment, index) => {
        const isActive = index === active;
        const isPassed = index < active;

        return (
          <Button
            key={moment.id}
            variant="ghost"
            aria-pressed={isActive}
            aria-label={`${moment.label}, ${moment.time}`}
            onClick={() => onSelect(index)}
            className={cn(
              "relative z-10 h-auto min-w-0 cursor-pointer flex-col items-center gap-2 rounded-none border-0 px-1 py-1 text-white/70 hover:bg-transparent hover:text-white dark:hover:bg-transparent",
              isActive && "text-white",
            )}
          >
            <span className="relative flex size-4 items-center justify-center">
              <span
                aria-hidden="true"
                className={cn(
                  "relative rounded-full transition-all",
                  isActive
                    ? "size-4 bg-amber-300"
                    : isPassed
                      ? "size-2.5 bg-amber-300"
                      : "size-2.5 bg-white/60",
                )}
              >
                {isActive && (
                  <svg
                    viewBox="0 0 32 32"
                    className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 -rotate-90"
                  >
                    <circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      strokeWidth="2"
                      className="stroke-white/30"
                    />
                    <motion.circle
                      key={String(isRunning)}
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="stroke-amber-300"
                      initial={{ pathLength: isRunning ? 0 : 1 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: isRunning ? duration : 0,
                        ease: "linear",
                      }}
                    />
                  </svg>
                )}
              </span>
            </span>
            <span className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-semibold tabular-nums">
                {moment.time}
              </span>
              <span className="truncate text-xs max-md:hidden">
                {moment.label}
              </span>
            </span>
          </Button>
        );
      })}
    </div>
  );
};

export default TimeBar;
