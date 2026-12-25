"use client";

import { useEffect, useState } from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const LEVELS = [
  { name: "Mild", shu: 500, tone: "border-teal-400 text-teal-400" },
  { name: "Medium", shu: 5000, tone: "border-amber-300 text-amber-300" },
  { name: "Hot", shu: 30000, tone: "border-amber-300 text-amber-300" },
  { name: "Very hot", shu: 100000, tone: "border-orange-400 text-orange-400" },
  {
    name: "Inferno",
    shu: 1000000,
    tone: "border-destructive text-destructive",
  },
];

const compact = (value: number) =>
  value >= 1000000
    ? `${value / 1000000}M`
    : value >= 1000
      ? `${value / 1000}K`
      : `${value}`;

type SpiceLevelProps = {
  defaultValue?: number;
  onValueChange?: (level: number) => void;
};

export default function SpiceLevel({
  defaultValue = 1,
  onValueChange,
}: SpiceLevelProps) {
  const reduce = useReducedMotion() ?? false;
  const [level, setLevel] = useState(defaultValue);
  const shu = useMotionValue(LEVELS[defaultValue].shu);
  const shuText = useTransform(shu, (value) =>
    Math.round(value).toLocaleString("en-US"),
  );
  const current = LEVELS[level];

  useEffect(() => {
    const controls = animate(shu, LEVELS[level].shu, {
      duration: reduce ? 0 : 0.7,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [level, reduce, shu]);

  const change = (next: number) => {
    setLevel(next);
    onValueChange?.(next);
  };

  const knob = (
    <motion.span
      key={level}
      aria-hidden="true"
      className="absolute -inset-1.5 rounded-full bg-current"
      initial={reduce ? false : { scale: 1.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.25 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
    />
  );

  return (
    <Card className="w-full max-w-sm gap-0 rounded-3xl border border-border p-0 ring-0">
      <CardContent className="flex flex-col gap-5 p-5">
        <div
          className="flex items-center justify-between gap-3"
          aria-hidden="true"
        >
          <span className="text-sm font-medium">Spice level</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-muted py-1 pr-3 pl-2 text-xs">
            <motion.span
              key={`dot-${level}`}
              className={cn("size-2 rounded-full bg-current", current.tone)}
              initial={reduce ? false : { scale: 1.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
            />
            <motion.span
              key={current.name}
              className="font-semibold"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
            >
              {current.name}
            </motion.span>
            <span className="h-3 w-px bg-border" />
            <span className="text-muted-foreground tabular-nums">
              <motion.span>{shuText}</motion.span> heat units
            </span>
          </span>
        </div>

        <SliderPrimitive.Root
          aria-label="Spice level"
          min={0}
          max={4}
          step={1}
          value={[level]}
          onValueChange={(value) =>
            change(Array.isArray(value) ? value[0] : (value as number))
          }
          thumbAlignment="edge"
          className="w-full"
        >
          <SliderPrimitive.Control className="relative flex h-6 w-full touch-none items-center select-none">
            <SliderPrimitive.Track className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <SliderPrimitive.Indicator
                className="h-full rounded-full bg-linear-to-r from-teal-400 via-amber-300 via-40% to-destructive"
                style={{
                  backgroundSize: level ? `${400 / level}% 100%` : undefined,
                }}
              />
            </SliderPrimitive.Track>
            <SliderPrimitive.Thumb
              getAriaValueText={(_formatted, value) =>
                `${LEVELS[value].name}, ${LEVELS[value].shu.toLocaleString("en-US")} heat units`
              }
              className={cn(
                "relative block size-5 rounded-full border-4 bg-background transition-colors duration-300 outline-none hover:cursor-grab focus-visible:ring-3 focus-visible:ring-foreground/30 data-dragging:cursor-grabbing",
                current.tone,
              )}
            >
              {knob}
            </SliderPrimitive.Thumb>
          </SliderPrimitive.Control>
        </SliderPrimitive.Root>

        <div aria-hidden="true" className="relative -mt-3 h-4">
          {LEVELS.map((item, index) => (
            <span
              key={item.name}
              style={{ left: `calc(10px + ${index} * (100% - 20px) / 4)` }}
              className={cn(
                "absolute top-0 -translate-x-1/2 text-xs tabular-nums transition-colors duration-300",
                index === level
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {compact(item.shu)}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
