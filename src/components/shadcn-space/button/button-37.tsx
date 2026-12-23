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
  Camera,
  FileText,
  Image,
  Paperclip,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AttachTool {
  label: string;
  icon: LucideIcon;
}

export interface AttachButtonProps {
  tools?: AttachTool[];
  onAttach?: (tool: string) => void;
  className?: string;
}

type Phase = "idle" | "open" | "uploading" | "done";

const defaultTools: AttachTool[] = [
  { label: "Photo", icon: Image },
  { label: "File", icon: FileText },
  { label: "Camera", icon: Camera },
];

// Pill width per phase, in px.
const WIDTH: Record<Phase, number> = {
  idle: 136,
  open: 300,
  uploading: 232,
  done: 232,
};
const UPLOAD_MS = 1300;

const spring = { type: "spring", stiffness: 320, damping: 26 } as const;
const bouncy = { type: "spring", stiffness: 420, damping: 14 } as const;

export default function AttachButton({
  tools = defaultTools,
  onAttach,
  className,
}: AttachButtonProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [picked, setPicked] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();
  const idleRef = useRef<HTMLButtonElement>(null);
  const firstToolRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const mounted = useRef(false);

  const progress = useMotionValue(0);
  const percent = useTransform(progress, (v) => `${Math.round(v)}%`);
  const barWidth = useTransform(progress, (v) => `${v}%`);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Focus the first tool on open, and the trigger again when back to idle.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (phase === "open") firstToolRef.current?.focus();
    if (phase === "idle") idleRef.current?.focus();
  }, [phase]);

  const pick = (label: string) => {
    onAttach?.(label);
    setPicked(label);
    setPhase("uploading");
    progress.set(0);
    animate(progress, 100, {
      duration: UPLOAD_MS / 1000,
      ease: [0.33, 1, 0.68, 1],
    });
    timers.current.push(
      setTimeout(() => setPhase("done"), UPLOAD_MS + 50),
      setTimeout(() => {
        setPhase("idle");
        setPicked(null);
        setCount((n) => n + 1);
      }, UPLOAD_MS + 1200),
    );
  };

  const busy = phase === "uploading" || phase === "done";
  const status = picked
    ? phase === "done"
      ? `${picked} attached`
      : `Uploading ${picked.toLowerCase()}`
    : "";

  const layer = "absolute inset-0 flex items-center";
  const fade = reduce ? { duration: 0.15 } : spring;

  return (
    <motion.div
      initial={false}
      animate={{ width: WIDTH[phase] }}
      transition={reduce ? { duration: 0 } : spring}
      whileHover={phase === "idle" && !reduce ? "hover" : undefined}
      whileTap={phase === "idle" && !reduce ? { scale: 0.94 } : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && phase === "open") setPhase("idle");
      }}
      className={cn(
        "relative h-12 overflow-hidden rounded-full bg-primary text-primary-foreground",
        className,
      )}
    >
      <AnimatePresence initial={false}>
        {phase === "idle" && (
          <motion.div
            key="idle"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
            transition={fade}
            className={layer}
          >
            <Button
              ref={idleRef}
              type="button"
              variant="ghost"
              className="size-full gap-2 rounded-full text-sm hover:cursor-pointer text-primary-foreground hover:bg-transparent hover:text-primary-foreground dark:hover:bg-transparent"
              aria-label={count ? `Attach, ${count} attached` : "Attach"}
              aria-expanded={false}
              onClick={() => setPhase("open")}
            >
              <motion.span
                variants={{ hover: { rotate: [0, -22, 12, -6, 0] } }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="flex"
              >
                <Paperclip className="size-4.5" />
              </motion.span>
              Attach
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={reduce ? false : { scale: 0.3 }}
                  animate={{ scale: 1 }}
                  transition={bouncy}
                  className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-sky-400 px-1 text-xs font-bold text-sky-950"
                >
                  {count}
                </motion.span>
              )}
            </Button>
          </motion.div>
        )}

        {phase === "open" && (
          <motion.div
            key="open"
            role="group"
            aria-label="Attach"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(layer, "justify-between gap-0.5 px-1.5")}
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool.label}
                initial={
                  reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.6 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reduce
                    ? { duration: 0.15 }
                    : { ...bouncy, delay: 0.12 + index * 0.055 }
                }
              >
                <Button
                  ref={index === 0 ? firstToolRef : undefined}
                  type="button"
                  variant="ghost"
                  className="h-9 gap-1.5 rounded-full px-2.5 text-sm hover:cursor-pointer text-primary-foreground hover:bg-sky-400/15 hover:text-sky-400 dark:hover:bg-sky-400/15 dark:hover:text-blue-500"
                  onClick={() => pick(tool.label)}
                >
                  <tool.icon className="size-4.5 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:scale-110" />
                  {tool.label}
                </Button>
              </motion.div>
            ))}

            <motion.div
              initial={
                reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.6 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={
                reduce
                  ? { duration: 0.15 }
                  : { ...bouncy, delay: 0.12 + tools.length * 0.055 }
              }
              className="flex items-center gap-1"
            >
              <span
                aria-hidden="true"
                className="h-6 w-px bg-current opacity-20"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-9 rounded-full text-primary-foreground hover:cursor-pointer hover:bg-sky-400/15 hover:text-sky-400 dark:hover:bg-sky-400/15 dark:hover:text-blue-500"
                aria-label="Close"
                onClick={() => setPhase("idle")}
              >
                <X className="size-4.5 transition-transform duration-300 group-hover/button:rotate-90" />
              </Button>
            </motion.div>
          </motion.div>
        )}

        {busy && (
          <motion.div
            key="progress"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              layer,
              "justify-center gap-2 text-sm font-medium transition-colors duration-300",
              phase === "done" && "text-sky-950",
            )}
          >
            <AnimatePresence initial={false}>
              {phase === "done" && (
                <motion.span
                  initial={reduce ? { opacity: 0 } : { y: "100%" }}
                  animate={{ y: "-20%", opacity: 1 }}
                  transition={{
                    duration: reduce ? 0.15 : 0.9,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                  className="absolute inset-0 text-sky-400"
                >
                  <svg
                    viewBox="0 0 100 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="size-full overflow-visible"
                  >
                    <motion.path
                      d="M0 8 Q12.5 0 25 8 T50 8 T75 8 T100 8 T125 8 T150 8 V200 H0 Z"
                      fill="currentColor"
                      animate={reduce ? undefined : { x: [0, -50] }}
                      transition={{
                        duration: 1.2,
                        ease: "linear",
                        repeat: Infinity,
                      }}
                    />
                  </svg>
                </motion.span>
              )}
            </AnimatePresence>
            {/* A thin sky line along the bottom that fades out once done. */}
            <motion.span
              initial={false}
              animate={{ opacity: phase === "done" ? 0 : 1 }}
              transition={{ duration: 0.4, delay: phase === "done" ? 0.2 : 0 }}
              style={{ width: barWidth }}
              className="absolute bottom-0 left-0 h-0.75 overflow-hidden bg-sky-400"
            >
              {phase === "uploading" && !reduce && (
                <motion.span
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    duration: 1,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 bg-linear-to-r from-transparent via-background/45 to-transparent"
                />
              )}
            </motion.span>

            <AnimatePresence initial={false}>
              {phase === "done" && (
                <motion.svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  initial={reduce ? false : { scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ ...bouncy, delay: 0.15 }}
                  className="relative size-4.5"
                >
                  <motion.path
                    d="M20 6 9 17l-5-5"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, ease: "easeOut", delay: 0.2 }}
                  />
                </motion.svg>
              )}
            </AnimatePresence>
            <span className="relative whitespace-nowrap">{status}</span>
            {phase === "uploading" && (
              <motion.span className="relative tabular-nums opacity-75">
                {percent}
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only" aria-live="polite">
        {status}
      </span>
    </motion.div>
  );
}
