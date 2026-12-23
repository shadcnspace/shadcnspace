"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  Camera,
  House,
  MessageCircle,
  SlidersHorizontal,
  User,
  type LucideIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface BubbleTab {
  value: string;
  label: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  /** Which part of the image stays visible. Defaults to the top. */
  position?: string;
  /** Text color class. The bubble, glow, label and dots follow currentColor. */
  tone: string;
}

export interface BubbleTabsProps {
  items?: BubbleTab[];
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const defaultItems: BubbleTab[] = [
  {
    value: "home",
    label: "Home",
    icon: House,
    image: "https://images.shadcnspace.com/assets/about/about-us-13-img-2.webp",
    alt: "Living room interior",
    position: "object-center",
    tone: "text-sky-400",
  },
  {
    value: "profile",
    label: "Profile",
    icon: User,
    image: "https://images.shadcnspace.com/assets/hero-img/hero-team-img-1.jpg",
    alt: "Profile photo",
    tone: "text-blue-500",
  },
  {
    value: "messages",
    label: "Messages",
    icon: MessageCircle,
    image: "https://images.shadcnspace.com/assets/landing-page/landing-page-06-team.webp",
    alt: "Team in conversation",
    tone: "text-orange-400",
  },
  {
    value: "camera",
    label: "Camera",
    icon: Camera,
    image: "https://images.shadcnspace.com/assets/hero-img/cameraman.webp",
    alt: "Person filming with a camera",
    tone: "text-teal-400",
  },
  {
    value: "settings",
    label: "Settings",
    icon: SlidersHorizontal,
    image: "https://images.shadcnspace.com/assets/about/about-us-16-img-2.webp",
    alt: "Adjusting a smartwatch",
    position: "object-center",
    tone: "text-red-500",
  },
];

const SIZE = 48;
const CRADLE = SIZE / 2 + 7;
const FILLET = 10;
const LEAD = { type: "spring", stiffness: 420, damping: 30 } as const;
const TRAIL = { type: "spring", stiffness: 150, damping: 22 } as const;

const DX = Math.sqrt((CRADLE + FILLET) ** 2 - FILLET ** 2);
const K = CRADLE / (CRADLE + FILLET);
const PX = DX * K;
const PY = FILLET * K;

/** Notch outline in local coordinates. The bar's top edge sits at y = 0. */
const notchLine = (span: number) => {
  const wn = span + 2 * DX;
  const a = DX;
  const b = DX + span;
  return [
    "M0 0",
    `A${FILLET} ${FILLET} 0 0 1 ${a - PX} ${PY}`,
    `A${CRADLE} ${CRADLE} 0 0 0 ${a} ${CRADLE}`,
    `L${b} ${CRADLE}`,
    `A${CRADLE} ${CRADLE} 0 0 0 ${b + PX} ${PY}`,
    `A${FILLET} ${FILLET} 0 0 1 ${wn} 0`,
  ].join(" ");
};

/** Area above the notch line, used to hide the bar border behind the bubble. */
const notchCover = (span: number) => {
  const wn = span + 2 * DX;
  const a = DX;
  const b = DX + span;
  return [
    "M0 -3",
    `L${wn} -3`,
    `L${wn} 0`,
    `A${FILLET} ${FILLET} 0 0 0 ${b + PX} ${PY}`,
    `A${CRADLE} ${CRADLE} 0 0 1 ${b} ${CRADLE}`,
    `L${a} ${CRADLE}`,
    `A${CRADLE} ${CRADLE} 0 0 1 ${a - PX} ${PY}`,
    `A${FILLET} ${FILLET} 0 0 0 0 0`,
    "Z",
  ].join(" ");
};

export default function BubbleTabs({
  items = defaultItems,
  defaultValue = items[0]?.value,
  onValueChange,
}: BubbleTabsProps) {
  const [value, setValue] = useState(defaultValue);
  const [landed, setLanded] = useState<string | undefined>(defaultValue);
  const [direction, setDirection] = useState(1);
  const [dragging, setDragging] = useState(false);
  // False until the bubble is measured, so it never shows in the wrong place.
  const [ready, setReady] = useState(false);
  const dragRef = useRef(false);
  const reduce = useReducedMotion() ?? false;

  const triggers = useRef(new Map<string, HTMLElement>());
  const target = useRef(defaultValue ?? "");

  const left = useMotionValue(0);
  const right = useMotionValue(SIZE);
  const width = useMotionValue(SIZE);
  const scaleY = useMotionValue(1);
  const notchLeft = useMotionValue(0);
  const notchWidth = useMotionValue(2 * DX);
  const lineD = useMotionValue(notchLine(0));
  const coverD = useMotionValue(notchCover(0));

  const order = items.map((item) => item.value);

  const edgesOf = (v: string) => {
    const el = triggers.current.get(v);
    const center = el ? el.offsetLeft + el.offsetWidth / 2 : 0;
    return { l: center - SIZE / 2, r: center + SIZE / 2 };
  };

  const current = items.find((item) => item.value === value);


  useEffect(() => {
    const sync = () => {
      const l = left.get();
      const r = right.get();
      const w = Math.max(SIZE, r - l);
      const span = Math.max(0, r - l - SIZE);
      width.set(w);
      scaleY.set(Math.max(0.82, 1 - (w - SIZE) / (SIZE * 5)));
      notchLeft.set(l + SIZE / 2 - DX);
      notchWidth.set(span + 2 * DX);
      lineD.set(notchLine(span));
      coverD.set(notchCover(span));
    };
    const snap = () => {
      const { l, r } = edgesOf(target.current);
      left.set(l);
      right.set(r);
      sync();
      if (triggers.current.get(target.current)?.offsetWidth) setReady(true);
    };
    snap();
    const frame = requestAnimationFrame(snap);
    // The first measurement can run before layout is ready, so measure again
    // whenever the tab bar gets its real size.
    const bar = triggers.current.get(target.current)?.parentElement;
    const observer = new ResizeObserver(snap);
    if (bar) observer.observe(bar);
    const stopLeft = left.on("change", sync);
    const stopRight = right.on("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      stopLeft();
      stopRight();
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const commit = (next: string) => {
    const dir = order.indexOf(next) > order.indexOf(target.current) ? 1 : -1;
    setDirection(dir);
    setValue(next);
    target.current = next;
    setLanded(undefined);
    onValueChange?.(next);
    return dir;
  };

  const flyTo = (next: string, dir: number) => {
    const { l, r } = edgesOf(next);
    if (reduce) {
      left.set(l);
      right.set(r);
      setLanded(next);
      return;
    }
    const done = () => {
      if (target.current === next) setLanded(next);
    };
    if (dir >= 0) {
      animate(right, r, LEAD);
      animate(left, l, { ...TRAIL, onComplete: done });
    } else {
      animate(left, l, LEAD);
      animate(right, r, { ...TRAIL, onComplete: done });
    }
  };

  const select = (next: string) => {
    if (next === target.current) return;
    flyTo(next, commit(next));
  };

  const onDragStart = (event: React.PointerEvent<HTMLSpanElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = true;
    setDragging(true);
    setLanded(undefined);
    left.stop();
    right.stop();
  };

  const onDragMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    const bar = event.currentTarget.parentElement;
    if (!dragRef.current || !bar) return;
    const rect = bar.getBoundingClientRect();
    const first = edgesOf(order[0]);
    const last = edgesOf(order[order.length - 1]);
    const min = first.l + SIZE / 2;
    const max = last.l + SIZE / 2;
    const x = Math.min(
      max,
      Math.max(min, event.clientX - rect.left - bar.clientLeft),
    );
    left.set(x - SIZE / 2);
    right.set(x + SIZE / 2);
    const nearest = order.reduce((best, v) =>
      Math.abs(edgesOf(v).l + SIZE / 2 - x) <
      Math.abs(edgesOf(best).l + SIZE / 2 - x)
        ? v
        : best,
    );
    if (nearest !== target.current) commit(nearest);
  };

  const onDragEnd = () => {
    if (!dragRef.current) return;
    dragRef.current = false;
    setDragging(false);
    flyTo(target.current, 0);
  };

  return (
    <Tabs
      value={value}
      onValueChange={(next) => select(String(next))}
      className="w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-border bg-card p-5"
    >
      <div className="relative pt-8 pb-2">
        <TabsList
          variant="line"
          activateOnFocus
          aria-label="Main navigation"
          className="relative grid h-16 w-full grid-cols-5 overflow-visible rounded-3xl! border border-border bg-card px-12 py-0 group-data-horizontal/tabs:h-16"
        >
          <motion.svg
            aria-hidden="true"
            className={cn("pointer-events-none absolute -top-px z-0 h-12 overflow-visible", !ready && "invisible")}
            style={{ left: notchLeft, width: notchWidth }}
          >
            <g transform="translate(0 0.5)">
              <motion.path d={coverD} className="fill-card" />
              <motion.path
                d={lineD}
                className="fill-none stroke-border"
                strokeWidth={1}
              />
            </g>
          </motion.svg>

          <motion.span
            aria-hidden="true"
            className={cn(
              "absolute -top-6 z-20 grid h-12 touch-none place-items-center rounded-full border border-current/50 bg-current/20 transition-colors duration-500",
              dragging ? "cursor-grabbing" : "cursor-grab",
              current?.tone,
              !ready && "invisible",
            )}
            onPointerDown={onDragStart}
            onPointerMove={onDragMove}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
            style={{ left, width, scaleY }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {current && (
                <motion.span
                  key={current.value}
                  initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0.4, rotate: 45, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.18 }}
                >
                  <current.icon className="size-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>

          {items.map((item) => {
            const active = item.value === value;
            const arrived = landed === item.value;
            return (
              <TabsTrigger
                key={item.value}
                value={item.value}
                ref={(el) => {
                  if (el) triggers.current.set(item.value, el);
                  else triggers.current.delete(item.value);
                }}
                className="group/tab relative z-10 h-full rounded-none border-0 p-0 text-muted-foreground after:hidden hover:cursor-pointer hover:text-foreground data-active:bg-transparent data-active:text-muted-foreground dark:data-active:border-transparent dark:data-active:bg-transparent dark:data-active:text-muted-foreground"
              >
                <motion.span
                  className={cn("grid place-items-center", active && !ready && item.tone)}
                  animate={{
                    opacity: active && ready ? 0 : 1,
                    scale: active && ready ? 0.4 : 1,
                  }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                >
                  <item.icon className="size-5 transition-transform duration-300 group-hover/tab:-translate-y-0.5" />
                </motion.span>

                <AnimatePresence initial={false}>
                  {arrived && (
                    <motion.span
                      className={cn(
                        "absolute inset-x-0 bottom-1.5 text-center text-xs font-medium",
                        item.tone,
                      )}
                      initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reduce ? 0 : 6 }}
                      transition={{ duration: 0.25 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>

      <div className="relative mt-4 h-64 w-full overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          {current && (
            <TabsContent
              key={current.value}
              value={current.value}
              render={
                <motion.div
                  initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              }
              className="h-full pt-1"
            >
              <img
                src={current.image}
                alt={current.alt}
                className={cn(
                    "h-full w-full rounded-xl object-cover",
                    current.position ?? "object-top",
                  )}
              />
            </TabsContent>
          )}
        </AnimatePresence>
      </div>
    </Tabs>
  );
}
