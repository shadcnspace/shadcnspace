"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  Cpu,
  HardDrive,
  MemoryStick,
  Minus,
  Plus,
  Shuffle,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { cn } from "@/lib/utils";

type Tone = "teal" | "sky" | "orange" | "amber";

const tones: Record<Tone, string> = {
  teal: "text-teal-400",
  sky: "text-sky-400",
  orange: "text-orange-400",
  amber: "text-amber-300",
};

export interface LiquidRowProps {
  label: string;
  subtitle: string;
  icon: LucideIcon;
  /** 0 to 100. */
  value: number;
  tone?: Tone;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
  onChange?: (value: number) => void;
  className?: string;
}

/* A wavy edge: x changes along y, so the liquid reads as a fill that moves left to right. */
const edge = (
  width: number,
  height: number,
  level: number,
  amplitude: number,
  phase: number,
  tilt: number,
) => {
  const base = width * level;
  let d = `M0 0 L${(base + wave(0, height, amplitude, phase, tilt)).toFixed(1)} 0`;
  for (let y = 4; y <= height; y += 4)
    d += ` L${(base + wave(y, height, amplitude, phase, tilt)).toFixed(1)} ${y}`;
  return `${d} L0 ${height} Z`;
};

const wave = (
  y: number,
  height: number,
  amplitude: number,
  phase: number,
  tilt: number,
) =>
  amplitude * Math.sin(y * 0.09 + phase) +
  amplitude * 0.45 * Math.sin(y * 0.21 - phase * 1.4) +
  tilt * (y - height / 2) * 0.16;

export const LiquidRow = ({
  label,
  subtitle,
  icon: Icon,
  value,
  tone = "teal",
  index = 0,
  onChange,
  className,
}: LiquidRowProps) => {
  const reduce = useReducedMotion() ?? false;
  const box = useRef<HTMLDivElement>(null);
  const back = useRef<SVGPathElement>(null);
  const front = useRef<SVGPathElement>(null);
  const size = useRef({ width: 400, height: 80 });
  const last = useRef<number | null>(null);
  const phase = useRef(0);
  const energy = useRef(0);

  const level = useMotionValue(0);
  const fill = useSpring(level, { stiffness: 90, damping: 11, mass: 0.8 });
  const fillSpeed = useVelocity(fill);
  const tiltTarget = useMotionValue(0);
  const tilt = useSpring(tiltTarget, { stiffness: 120, damping: 14 });
  const percent = useTransform(fill, (latest) =>
    Math.round(Math.min(Math.max(latest, 0), 1) * 100),
  );

  /* The first fill runs from empty, one row after another, so the liquid pours in. */
  const poured = useRef(false);
  useEffect(() => {
    if (poured.current) {
      level.set(value / 100);
      return;
    }
    poured.current = true;
    const timer = window.setTimeout(
      () => level.set(value / 100),
      reduce ? 0 : 200 + index * 160,
    );
    return () => window.clearTimeout(timer);
  }, [value, level, index, reduce]);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      size.current = { width: rect.width, height: rect.height };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const { width, height } = size.current;
    if (!back.current || !front.current) return;
    energy.current = Math.max(
      energy.current * 0.95,
      Math.min(Math.abs(fillSpeed.get()) * 0.5, 1),
    );
    if (!reduce) phase.current += (Math.min(delta, 50) / 1000) * 2.4;
    const amplitude = reduce ? 0 : 1.6 + energy.current * 9;
    const slope = reduce ? 0 : tilt.get();
    const current = Math.min(Math.max(fill.get(), 0), 1.04);
    front.current.setAttribute(
      "d",
      edge(width, height, current, amplitude, phase.current, slope),
    );
    back.current.setAttribute(
      "d",
      edge(
        width,
        height,
        Math.max(current - 0.02, 0),
        amplitude * 1.2,
        phase.current + 1.7,
        slope,
      ),
    );
  });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (last.current !== null)
      energy.current = Math.min(
        energy.current + Math.abs(event.clientX - last.current) / 80,
        1,
      );
    last.current = event.clientX;
    tiltTarget.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const leave = () => {
    last.current = null;
    tiltTarget.set(0);
  };

  const step = (amount: number) =>
    onChange?.(Math.min(Math.max(value + amount, 0), 100));

  return (
    <motion.div
      role="listitem"
      className={cn(className)}
      initial={reduce ? false : { opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div ref={box} onPointerMove={move} onPointerLeave={leave}>
        <Item
          variant="outline"
          className={cn(
            "relative h-20 flex-nowrap gap-3 overflow-hidden rounded-2xl bg-card px-4 transition-colors duration-200 hover:border-foreground/20",
            tones[tone],
          )}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <path ref={back} className="fill-current opacity-15" />
            <path ref={front} className="fill-current opacity-25" />
          </svg>

          <ItemMedia className="relative size-10 rounded-xl border border-border bg-background text-foreground translate-y-0! self-center!">
            <Icon aria-hidden="true" className="size-5" />
          </ItemMedia>
          <ItemContent className="relative min-w-0 gap-0 text-foreground">
            <ItemTitle className="font-semibold">{label}</ItemTitle>
            <ItemDescription className="line-clamp-1 text-xs">
              {subtitle}
            </ItemDescription>
          </ItemContent>
          <ItemActions className="relative shrink-0 gap-3 text-foreground">
            <span
              role="meter"
              aria-label={label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
              className="flex items-baseline tabular-nums"
            >
              <motion.span className="text-2xl font-semibold">
                {percent}
              </motion.span>
              <span className="text-sm text-muted-foreground">%</span>
            </span>
            <span className="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label={`Lower ${label}`}
                onClick={() => step(-12)}
                className="cursor-pointer rounded-full"
              >
                <Minus aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label={`Raise ${label}`}
                onClick={() => step(12)}
                className="cursor-pointer rounded-full"
              >
                <Plus aria-hidden="true" />
              </Button>
            </span>
          </ItemActions>
        </Item>
      </div>
    </motion.div>
  );
};

const initial: {
  label: string;
  subtitle: string;
  icon: LucideIcon;
  value: number;
  tone: Tone;
}[] = [
  {
    label: "Storage",
    subtitle: "720 GB of 1 TB used",
    icon: HardDrive,
    value: 72,
    tone: "teal",
  },
  {
    label: "Memory",
    subtitle: "7.6 GB of 16 GB in use",
    icon: MemoryStick,
    value: 48,
    tone: "sky",
  },
  {
    label: "Processor",
    subtitle: "Eight cores, busy",
    icon: Cpu,
    value: 86,
    tone: "orange",
  },
  {
    label: "Bandwidth",
    subtitle: "Quiet this hour",
    icon: Wifi,
    value: 31,
    tone: "amber",
  },
];

const LiquidMeters = () => {
  const [values, setValues] = useState(initial.map((row) => row.value));

  const shuffle = () =>
    setValues(initial.map(() => Math.round(10 + Math.random() * 85)));

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ItemGroup className="gap-3">
        {initial.map((row, index) => (
          <LiquidRow
            key={row.label}
            {...row}
            index={index}
            value={values[index]}
            onChange={(next) =>
              setValues((list) =>
                list.map((item, position) =>
                  position === index ? next : item,
                ),
              )
            }
          />
        ))}
      </ItemGroup>
      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>
          Move the pointer across a row, or change a value, to make the liquid
          slosh.
        </span>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={shuffle}
          className="cursor-pointer"
        >
          <Shuffle aria-hidden="true" />
          Shuffle
        </Button>
      </div>
    </div>
  );
};

export default LiquidMeters;
