"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  ChartColumn,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  User,
  type LucideIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface ArcTab {
  value: string;
  label: string;
  icon: LucideIcon;
  title: string;
  text: string;
  /** Text color class. The ring, glow and label all follow currentColor. */
  tone: string;
}

export interface ArcTabsProps {
  items?: ArcTab[];
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const defaultItems: ArcTab[] = [
  {
    value: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    title: "Overview",
    text: "Everything happening in your workspace.",
    tone: "text-sky-400",
  },
  {
    value: "projects",
    label: "Projects",
    icon: FolderKanban,
    title: "Projects",
    text: "Track every project from idea to launch.",
    tone: "text-blue-500",
  },
  {
    value: "inbox",
    label: "Inbox",
    icon: Inbox,
    title: "Inbox",
    text: "Replies and mentions, all in one place.",
    tone: "text-teal-400",
  },
  {
    value: "reports",
    label: "Reports",
    icon: ChartColumn,
    title: "Reports",
    text: "Numbers that explain themselves.",
    tone: "text-red-500",
  },
  {
    value: "account",
    label: "Account",
    icon: User,
    title: "Account",
    text: "Manage your profile and preferences.",
    tone: "text-amber-300",
  },
];

const RING = 40;
const LEAD = { type: "spring", stiffness: 420, damping: 30 } as const;
const TRAIL = { type: "spring", stiffness: 150, damping: 22 } as const;

export default function ArcTabs({
  items = defaultItems,
  defaultValue = items[0]?.value,
  onValueChange,
}: ArcTabsProps) {
  const [value, setValue] = useState(defaultValue);
  const [, setLanded] = useState<string | undefined>(defaultValue);
  const [dragging, setDragging] = useState(false);
  const reduce = useReducedMotion() ?? false;

  const listRef = useRef<HTMLDivElement>(null);
  const triggers = useRef(new Map<string, HTMLElement>());
  const target = useRef(defaultValue ?? "");
  const dragRef = useRef(false);
  const dirRef = useRef(1);

  const left = useMotionValue(0);
  const right = useMotionValue(RING);
  const width = useTransform([left, right], ([l, r]: number[]) =>
    Math.max(RING, r - l),
  );
  const scaleY = useTransform(width, (w) =>
    Math.max(0.8, 1 - (w - RING) / (RING * 5)),
  );

  const order = items.map((item) => item.value);

  const centerOf = (v: string) => {
    const el = triggers.current.get(v);
    return el ? el.offsetLeft + el.offsetWidth / 2 : 0;
  };

  const flyTo = (v: string, dir: number) => {
    const c = centerOf(v);
    const l = c - RING / 2;
    const r = c + RING / 2;
    if (reduce) {
      left.set(l);
      right.set(r);
      setLanded(v);
      return;
    }
    const done = () => {
      if (target.current === v) setLanded(v);
    };
    if (dir >= 0) {
      animate(right, r, LEAD);
      animate(left, l, { ...TRAIL, onComplete: done });
    } else {
      animate(left, l, LEAD);
      animate(right, r, { ...TRAIL, onComplete: done });
    }
  };

  const commit = (next: string) => {
    const dir = order.indexOf(next) > order.indexOf(target.current) ? 1 : -1;
    dirRef.current = dir;
    target.current = next;
    setValue(next);
    setLanded(undefined);
    onValueChange?.(next);
    return dir;
  };

  const select = (next: string) => {
    if (next === target.current) return;
    flyTo(next, commit(next));
  };

  useEffect(() => {
    const snap = () => {
      const c = centerOf(target.current);
      left.set(c - RING / 2);
      right.set(c + RING / 2);
    };
    snap();
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(snap);
    observer.observe(list);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDragStart = (event: React.PointerEvent<HTMLSpanElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = true;
    setDragging(true);
    setLanded(undefined);
    left.stop();
    right.stop();
  };

  const onDragMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    const list = listRef.current;
    if (!dragRef.current || !list) return;
    const rect = list.getBoundingClientRect();
    const first = centerOf(order[0]);
    const last = centerOf(order[order.length - 1]);
    const x = Math.min(last, Math.max(first, event.clientX - rect.left));
    left.set(x - RING / 2);
    right.set(x + RING / 2);
    const nearest = order.reduce((best, v) =>
      Math.abs(centerOf(v) - x) < Math.abs(centerOf(best) - x) ? v : best,
    );
    if (nearest !== target.current) commit(nearest);
  };

  const onDragEnd = () => {
    if (!dragRef.current) return;
    dragRef.current = false;
    setDragging(false);
    flyTo(target.current, 0);
  };

  const index = Math.max(0, order.indexOf(value ?? ""));
  const current = items[index];
  const direction = dirRef.current;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <Tabs
      value={value}
      onValueChange={(next) => select(String(next))}
      className="relative w-full max-w-md gap-0 overflow-hidden rounded-3xl border border-border bg-card p-6"
    >

      <div className="relative h-40">
        <div
          className={cn(
            "flex items-center justify-center gap-2 text-xs font-medium tracking-widest text-muted-foreground transition-colors duration-500",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full bg-current transition-colors duration-500",
              current?.tone,
            )}
          />
          <span>WORKSPACE</span>
          <span className="h-px w-4 bg-border" />
          <span className="tabular-nums">
            {pad(index + 1)} / {pad(items.length)}
          </span>
        </div>

        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          {current && (
            <TabsContent
              key={current.value}
              value={current.value}
              render={
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, filter: reduce ? "blur(0px)" : "blur(6px)" }}
                  transition={{ duration: 0.2 }}
                />
              }
              className="mt-4 flex flex-col items-center gap-2 text-center"
            >
              <h3 className="flex text-5xl font-bold tracking-tight text-foreground">
                {current.title.split("").map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    className="inline-block"
                    initial={{
                      opacity: 0,
                      y: reduce ? 0 : 28,
                      filter: reduce ? "blur(0px)" : "blur(8px)",
                    }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: reduce ? 0 : i * 0.04,
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </h3>
              <motion.p
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.2 }}
                className="text-sm text-muted-foreground"
              >
                {current.text}
              </motion.p>
            </TabsContent>
          )}
        </AnimatePresence>
      </div>

      <div className="relative mt-4">
        <TabsList
          ref={listRef}
          variant="line"
          activateOnFocus
          aria-label="Main navigation"
          className={cn(
            "relative grid h-20 w-full grid-cols-5 rounded-2xl! border border-border bg-background p-0 transition-colors duration-500 group-data-horizontal/tabs:h-20",
            current?.tone,
          )}
        >
          <motion.span
            aria-hidden="true"
            onPointerDown={onDragStart}
            onPointerMove={onDragMove}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
            className={cn(
              "absolute top-2.5 z-10 h-10 touch-none rounded-full border-2 border-current bg-current/10 transition-colors duration-500",
              dragging ? "cursor-grabbing" : "cursor-grab",
              current?.tone,
            )}
            style={{ left, width, scaleY }}
          />

          {items.map((item) => {
            const active = item.value === value;
            return (
              <TabsTrigger
                key={item.value}
                value={item.value}
                ref={(el) => {
                  if (el) triggers.current.set(item.value, el);
                  else triggers.current.delete(item.value);
                }}
                className="group/tab relative h-full flex-col gap-1.5 rounded-none border-0 pt-2.5 pb-2 text-xs text-muted-foreground after:hidden hover:cursor-pointer hover:text-foreground data-active:text-current dark:data-active:text-current"
              >
                <motion.span
                  className="relative grid size-10 place-items-center"
                  animate={{ scale: active ? 1.12 : 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                >
                  <item.icon className="size-4 transition-transform duration-300 group-hover/tab:-translate-y-0.5" />
                </motion.span>
                <span className="font-medium">{item.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

      </div>

      <p className="mt-10 text-center text-xs text-muted-foreground">
        Click a tab or{" "}
        <span className="font-medium text-foreground">drag the light</span>{" "}
        along the bar.
      </p>
    </Tabs>
  );
}
