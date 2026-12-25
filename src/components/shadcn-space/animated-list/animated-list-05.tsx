"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcwIcon, SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const script = [
  { from: "user", text: "Can you summarize last week's sign ups?" },
  { from: "assistant", text: "Sure. You had 3,904 sign ups, up 21.8% on the week before." },
  { from: "assistant", text: "Most came from the pricing page after Tuesday's launch post." },
  { from: "user", text: "Nice. Which plan did they pick?" },
  { from: "assistant", text: "62% started on Pro, 31% on Team, and 7% asked for Enterprise." },
] as const;

export default function AnimatedList05() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(1);
  const done = count >= script.length;
  const nextIsAssistant = !done && script[count].from === "assistant";

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setCount((value) => value + 1), nextIsAssistant ? 1600 : 1100);
    return () => clearTimeout(timer);
  }, [count, done, nextIsAssistant]);

  const enter = reduce
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 12, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 } };

  return (
    <div className="bg-background flex w-full max-w-sm flex-col rounded-xl border border-border">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-foreground flex items-center gap-2 text-sm font-medium">
          <SparklesIcon className="size-4 text-blue-500" />
          Insights assistant
        </span>
        <button
          type="button"
          onClick={() => setCount(1)}
          aria-label="Replay conversation"
          className="text-muted-foreground hover:bg-muted hover:text-foreground flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
        >
          <RotateCcwIcon className="size-3.5" />
        </button>
      </div>

      <div className="flex h-96 flex-col justify-end gap-2 overflow-hidden p-4" aria-live="polite">
        <AnimatePresence initial={false}>
          {script.slice(0, count).map((message, index) => (
            <motion.div
              key={index}
              layout={!reduce}
              {...enter}
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className={cn(
                "max-w-4/5 rounded-2xl px-3.5 py-2 text-sm",
                message.from === "user"
                  ? "bg-blue-500 self-end rounded-br-md text-white"
                  : "bg-muted text-foreground self-start rounded-bl-md",
              )}
            >
              {message.text}
            </motion.div>
          ))}
          {nextIsAssistant && (
            <motion.div
              key={`typing-${count}`}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-muted flex gap-1 self-start rounded-2xl rounded-bl-md px-3.5 py-3"
              aria-label="Assistant is typing"
            >
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  className="bg-muted-foreground size-1.5 rounded-full"
                  animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: dot * 0.15 }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
