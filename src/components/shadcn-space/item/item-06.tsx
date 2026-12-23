"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import { FileText, Stamp, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { cn } from "@/lib/utils";

export interface StampRowProps {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  /** Date printed on the stamp, already formatted. */
  stampDate?: string;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
  onApprove?: (id: string) => void;
  onUndo?: (id: string) => void;
  className?: string;
}

const HOLD_SECONDS = 0.9;
const RING = 2 * Math.PI * 19;

export const StampRow = ({
  id,
  title,
  subtitle,
  amount,
  stampDate = "Today",
  index = 0,
  onApprove,
  onUndo,
  className,
}: StampRowProps) => {
  const reduce = useReducedMotion() ?? false;
  const filter = useId().replace(/:/g, "");
  const [approved, setApproved] = useState(false);
  const [holding, setHolding] = useState(false);
  const progress = useMotionValue(0);
  const control = useRef<AnimationPlaybackControls | undefined>(undefined);
  const done = useRef(false);

  const bleed = useTransform(progress, [0, 1], [0, 900]);
  const dash = useTransform(progress, (value) => RING * (1 - value));
  const press = useTransform(progress, [0, 1], [1, 0.9]);

  useEffect(() => () => control.current?.stop(), []);

  const land = () => {
    done.current = true;
    setHolding(false);
    setApproved(true);
    if (!reduce) navigator.vibrate?.(18);
    onApprove?.(id);
    animate(progress, 0, { duration: 0.01 });
  };

  const start = () => {
    if (approved || done.current) return;
    setHolding(true);
    control.current?.stop();
    control.current = animate(progress, 1, {
      duration: reduce ? 0.01 : HOLD_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: land,
    });
  };

  const release = () => {
    if (done.current || !holding) return;
    setHolding(false);
    control.current?.stop();
    control.current = animate(progress, 0, { duration: 0.3, ease: "easeOut" });
  };

  const undo = () => {
    done.current = false;
    setApproved(false);
    onUndo?.(id);
  };

  const keys = (event: KeyboardEvent<HTMLButtonElement>) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      start();
    }
  };

  return (
    <motion.div
      role="listitem"
      className={cn(
        "relative overflow-hidden border-b border-border bg-card last:border-b-0",
        className,
      )}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: reduce ? 0 : approved ? [0, 4, -1.5, 0] : 0 }}
      transition={{
        opacity: { duration: 0.45, delay: index * 0.1 },
        y: approved
          ? { duration: 0.32, delay: 0.02 }
          : { duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] },
      }}
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id={filter} x="-10%" y="-20%" width="120%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.5"
              result="rough"
            />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.3"
              result="speckle"
            />
            <feComposite in="rough" in2="speckle" operator="in" />
          </filter>
        </defs>
      </svg>

      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-8 size-px rounded-full bg-teal-400/20"
        style={{ scale: reduce ? 0 : bleed }}
      />

      <Item
        className={cn(
          "relative flex-nowrap gap-3 rounded-none border-0 px-4 py-3 transition-colors duration-300",
          approved && "bg-teal-400/5",
        )}
      >
        <ItemMedia className="size-10 rounded-xl border border-border bg-muted translate-y-0! self-center!">
          <FileText aria-hidden="true" className="size-5" />
        </ItemMedia>
        <ItemContent className="min-w-0 gap-0">
          <ItemTitle className="font-semibold">{title}</ItemTitle>
          <ItemDescription className="line-clamp-1 text-xs">
            {subtitle}
          </ItemDescription>
        </ItemContent>
        <span className="shrink-0 text-sm font-semibold tabular-nums">
          {amount}
        </span>

        <ItemActions className="relative w-24 shrink-0 justify-end">
          <AnimatePresence>
            {approved && (
              <motion.span
                key="mark"
                role="img"
                aria-label={`Approved on ${stampDate}`}
                className="absolute right-0 flex -rotate-6 flex-col items-center rounded-lg border-2 border-teal-400 px-2 py-0.5 leading-tight text-teal-400"
                style={{ filter: `url(#${filter})` }}
                initial={
                  reduce
                    ? false
                    : { scale: 2.4, y: -26, rotate: -22, opacity: 0 }
                }
                animate={{ scale: 1, y: 0, rotate: -6, opacity: 1 }}
                exit={{ y: -14, opacity: 0, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 560, damping: 18 }}
              >
                <span className="text-sm font-bold">Approved</span>
                <span className="text-xs tabular-nums">{stampDate}</span>
              </motion.span>
            )}
          </AnimatePresence>

          {!approved && (
            <motion.button
              type="button"
              aria-label={`Hold to approve ${title}`}
              onPointerDown={start}
              onPointerUp={release}
              onPointerLeave={release}
              onPointerCancel={release}
              onKeyDown={keys}
              onKeyUp={(event) =>
                (event.key === " " || event.key === "Enter") && release()
              }
              onBlur={release}
              style={{ scale: reduce ? 1 : press }}
              className="relative flex size-11 touch-none cursor-pointer items-center justify-center rounded-full border border-border bg-background outline-none transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 44 44"
                className="absolute inset-0 size-full -rotate-90"
              >
                <motion.circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="stroke-teal-400"
                  strokeDasharray={RING}
                  style={{ strokeDashoffset: dash }}
                />
              </svg>
              {!holding && !reduce && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-teal-400"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 1,
                    delay: index * 0.4,
                    ease: "easeOut",
                  }}
                />
              )}
              <motion.span
                className="flex"
                animate={holding ? { y: 2 } : { y: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
              >
                <Stamp aria-hidden="true" className="size-5" />
              </motion.span>
            </motion.button>
          )}
        </ItemActions>
      </Item>

      <ItemFooter className="relative px-4 pb-2 text-xs text-muted-foreground">
        <span aria-live="polite">
          {approved
            ? "Approved. Undo if that was a mistake."
            : holding
              ? "Keep holding"
              : "Press and hold the stamp to approve"}
        </span>
        {approved ? (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={undo}
            className="cursor-pointer"
          >
            <Undo2 aria-hidden="true" />
            Undo
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={land}
            className="cursor-pointer sr-only focus-visible:not-sr-only"
          >
            Approve now
          </Button>
        )}
      </ItemFooter>
    </motion.div>
  );
};

const rows: Omit<StampRowProps, "onApprove" | "onUndo">[] = [
  {
    id: "trip",
    title: "Travel, December trip",
    subtitle: "Submitted by Maya Patel",
    amount: "$2,480.00",
    stampDate: "18 Dec",
  },
  {
    id: "licence",
    title: "Design tool licences",
    subtitle: "Submitted by Daniel Reed",
    amount: "$640.00",
    stampDate: "18 Dec",
  },
  {
    id: "print",
    title: "Print run, packaging",
    subtitle: "Submitted by Sophie Brandt",
    amount: "$1,125.50",
    stampDate: "18 Dec",
  },
];

const StampRows = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ItemGroup className="gap-0 overflow-hidden rounded-2xl border border-border bg-card">
        {rows.map((row, position) => (
          <StampRow
            key={row.id}
            {...row}
            index={position}
            onApprove={() => setCount((value) => value + 1)}
            onUndo={() => setCount((value) => Math.max(value - 1, 0))}
          />
        ))}
      </ItemGroup>
      <p className="text-center text-xs text-muted-foreground">
        {count === 0
          ? "Nothing approved yet."
          : `${count} of ${rows.length} approved.`}
      </p>
    </div>
  );
};

export default StampRows;
