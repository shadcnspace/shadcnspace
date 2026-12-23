"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  ChartColumn,
  CreditCard,
  LayoutDashboard,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface SpotlightTab {
  value: string;
  label: string;
  icon: LucideIcon;
  title: string;
  text: string;
  points: string[];
  /** Text color class. The pill, the icon, the ripple and the numbers follow currentColor. */
  tone: string;
}

export interface SpotlightTabsProps {
  items?: SpotlightTab[];
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const defaultItems: SpotlightTab[] = [
  {
    value: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    title: "Your workspace at a glance",
    text: "Key numbers and the latest activity, all in one calm view.",
    points: [
      "Live visits and signups",
      "Recent activity feed",
      "Pinned shortcuts",
    ],
    tone: "text-sky-400",
  },
  {
    value: "reports",
    label: "Reports",
    icon: ChartColumn,
    title: "Reports that write themselves",
    text: "Scheduled summaries land in your inbox every Monday.",
    points: [
      "Weekly and monthly digests",
      "Export to CSV or PDF",
      "Share with one link",
    ],
    tone: "text-blue-500",
  },
  {
    value: "team",
    label: "Team",
    icon: Users,
    title: "Everyone in the right role",
    text: "Invite people and see who is working on what.",
    points: [
      "Invite by email",
      "Owner, editor and viewer roles",
      "Activity per member",
    ],
    tone: "text-teal-400",
  },
  {
    value: "billing",
    label: "Billing",
    icon: CreditCard,
    title: "Billing without surprises",
    text: "Plans, invoices and payment methods, always up to date.",
    points: [
      "Download every invoice",
      "Switch plans any time",
      "Update your card securely",
    ],
    tone: "text-orange-400",
  },
];

const LENS = 40;
const FOLLOW = { type: "spring", stiffness: 420, damping: 32 } as const;

export default function SpotlightTabs({
  items = defaultItems,
  defaultValue = items[0]?.value,
  onValueChange,
}: SpotlightTabsProps) {
  const [value, setValue] = useState(defaultValue);
  const [hovered, setHovered] = useState<string | null>(null);
  const [ripple, setRipple] = useState<{ key: number; x: number; y: number }>();
  const [origin, setOrigin] = useState(50);
  const reduce = useReducedMotion() ?? false;

  const listRef = useRef<HTMLDivElement>(null);
  const triggers = useRef(new Map<string, HTMLElement>());
  const point = useRef({ x: 0, y: 0 });
  const count = useRef(0);

  const lensX = useMotionValue(0);
  const lensW = useMotionValue(LENS);

  const current = items.find((item) => item.value === value);
  const lensTone = current?.tone;

  const rest = (target: string | undefined) => {
    const el = triggers.current.get(target ?? "");
    if (!el) return;
    const x = el.offsetLeft + 4;
    const w = el.offsetWidth - 8;
    if (reduce) {
      lensX.set(x);
      lensW.set(w);
      return;
    }
    animate(lensX, x, FOLLOW);
    animate(lensW, w, FOLLOW);
  };

  useEffect(() => {
    const place = () => {
      const t = triggers.current.get(value ?? "");
      if (t) {
        lensX.set(t.offsetLeft + 4);
        lensW.set(t.offsetWidth - 8);
      }
    };
    place();
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const trackPoint = (event: PointerEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list) return;
    const box = list.getBoundingClientRect();
    point.current = {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
    };
  };

  const select = (next: string) => {
    if (next === value) return;
    const list = listRef.current;
    if (list) {
      setOrigin(
        Math.min(100, Math.max(0, (point.current.x / list.offsetWidth) * 100)),
      );
    }
    if (!reduce) {
      setRipple({ key: count.current++, ...point.current });
    }
    setValue(next);
    rest(next);
    onValueChange?.(next);
  };

  return (
    <Tabs
      value={value}
      onValueChange={(next) => select(String(next))}
      className="w-full max-w-md items-stretch gap-0"
    >
      <TabsList
        variant="line"
        activateOnFocus
        aria-label="Workspace sections"
        ref={listRef}
        onPointerDown={trackPoint}
        className="relative grid h-12 w-full grid-cols-4 gap-0 overflow-hidden rounded-full! border border-border bg-transparent p-1 group-data-horizontal/tabs:h-12"
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-colors duration-300",
            lensTone,
          )}
        >
          <motion.span
            className="absolute top-1 h-10 rounded-full border border-current/40 bg-current/15"
            style={{ x: lensX, width: lensW }}
          />
          {ripple && !reduce && (
            <motion.span
              key={ripple.key}
              className="absolute top-0 left-0 size-8 rounded-full border-2 border-current"
              initial={{ x: ripple.x - 16, y: ripple.y - 16, scale: 0, opacity: 0.7 }}
              animate={{ x: ripple.x - 16, y: ripple.y - 16, scale: 9, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          )}
        </div>

        {items.map((item) => {
          const active = item.value === value;
          const lit = active || item.value === hovered;
          return (
            <TabsTrigger
              key={item.value}
              value={item.value}
              ref={(el) => {
                if (el) triggers.current.set(item.value, el);
                else triggers.current.delete(item.value);
              }}
              onPointerEnter={() => setHovered(item.value)}
              onPointerLeave={() => setHovered(null)}
              className="relative z-10 h-full rounded-full border-0 bg-transparent px-2 text-muted-foreground after:hidden hover:cursor-pointer hover:bg-transparent data-active:bg-transparent dark:data-active:border-transparent dark:data-active:bg-transparent"
            >
              {/* Same pill as the selected tab, faded in on hover. */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-1 inset-y-0 scale-95 rounded-full border border-current/40 bg-current/15 opacity-0 transition duration-300 ease-out motion-reduce:transition-none",
                  !active && item.value === hovered && "scale-100 opacity-100",
                  item.tone,
                )}
              />
              <span
                className={cn(
                  "relative flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ease-out",
                  lit && item.tone,
                )}
              >
                <motion.span
                  className="grid place-items-center"
                  animate={{ scale: active && !reduce ? [1, 1.35, 1] : 1 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <item.icon className="size-4" />
                </motion.span>
                {item.label}
              </span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      <div className="relative mt-4 h-64 w-full">
        <AnimatePresence initial={false} mode="popLayout">
          {current && (
            <TabsContent
              key={current.value}
              value={current.value}
              render={
                <motion.div
                  initial={{
                    clipPath: reduce
                      ? "circle(150% at 50% 0%)"
                      : `circle(0% at ${origin}% 0%)`,
                  }}
                  animate={{ clipPath: `circle(150% at ${origin}% 0%)` }}
                  exit={{ opacity: 0, transition: { delay: reduce ? 0 : 0.68, duration: 0.02 } }}
                  transition={{ duration: reduce ? 0 : 0.7, ease: "easeInOut" }}
                />
              }
              className={cn(
                "flex h-full flex-col gap-4 rounded-2xl border border-border bg-background p-5",
                current.tone,
              )}
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-widest uppercase">
                  {current.label}
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {current.title}
                </h3>
                <p className="text-sm text-muted-foreground">{current.text}</p>
              </div>

              <ol className="flex flex-col">
                {current.points.map((text, i) => (
                  <motion.li
                    key={text}
                    className="relative flex items-center gap-4 py-2.5 text-sm"
                    initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.25 + i * 0.07,
                      duration: 0.3,
                    }}
                  >
                    <span className="font-mono text-xs font-semibold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-foreground">{text}</span>
                    <span className="absolute inset-x-0 bottom-0 h-px bg-border" />
                  </motion.li>
                ))}
              </ol>
            </TabsContent>
          )}
        </AnimatePresence>
      </div>
    </Tabs>
  );
}
