"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownLeftIcon, ArrowUpRightIcon, RefreshCwIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FeedEvent = {
  name: string;
  detail: string;
  amount: number;
  kind: "in" | "out" | "refund";
};

const events: FeedEvent[] = [
  { name: "Maya Chen", detail: "Pro plan, yearly", amount: 228, kind: "in" },
  { name: "AWS", detail: "Compute, November", amount: 312.4, kind: "out" },
  { name: "Liam Patel", detail: "Team plan, monthly", amount: 69, kind: "in" },
  { name: "Sofia Reyes", detail: "Refund for duplicate charge", amount: 24, kind: "refund" },
  { name: "Noah Kim", detail: "Pro plan, monthly", amount: 24, kind: "in" },
  { name: "Figma", detail: "Design seats", amount: 45, kind: "out" },
  { name: "Ava Moore", detail: "Enterprise invoice #2041", amount: 1840, kind: "in" },
];

const tone = {
  in: { icon: ArrowDownLeftIcon, badge: "bg-teal-400/15 text-teal-400", text: "text-teal-400", sign: "+" },
  out: { icon: ArrowUpRightIcon, badge: "bg-orange-400/15 text-orange-400", text: "text-foreground", sign: "-" },
  refund: { icon: RefreshCwIcon, badge: "bg-amber-300/20 text-amber-300", text: "text-foreground", sign: "-" },
};

const VISIBLE = 5;

export default function AnimatedList04() {
  const reduce = useReducedMotion();
  const [feed, setFeed] = useState(() =>
    events.slice(0, 3).map((event, index) => ({ ...event, id: index })),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setFeed((current) => {
        const nextId = current[0].id + 1;
        const next = { ...events[nextId % events.length], id: nextId };
        return [next, ...current].slice(0, VISIBLE);
      });
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-background flex w-full max-w-sm flex-col rounded-xl border border-border">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <p className="text-foreground text-sm font-medium">Live transactions</p>
        <span className="flex items-center gap-1.5 text-xs text-teal-400">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-teal-400" />
          </span>
          Live
        </span>
      </div>
      <ul className="flex h-80 flex-col gap-2 overflow-hidden p-3" aria-live="polite">
        <AnimatePresence initial={false}>
          {feed.map((event) => {
            const style = tone[event.kind];
            return (
              <motion.li
                key={event.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", style.badge)}>
                  <style.icon className="size-4" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-foreground truncate text-sm font-medium">{event.name}</span>
                  <span className="text-muted-foreground truncate text-xs">{event.detail}</span>
                </span>
                <span className={cn("text-sm font-medium tabular-nums", style.text)}>
                  {style.sign}${event.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
