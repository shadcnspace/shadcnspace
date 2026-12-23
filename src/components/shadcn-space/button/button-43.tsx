"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { Check, FileText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WIDTH = 240;
const HEIGHT = 56;
const HOLD_SECONDS = 1.8;
const COLUMNS = 8;
const FEED_END = 0.75;
const FLIGHT = 0.3;

/* Fixed pseudo random values, so server and client render the same pieces. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 91.7) * 43758.5453;
  return Math.round((value - Math.floor(value)) * 1000) / 1000;
};

/* Each column is torn into four jagged triangles. Points are in percent. */
const PIECES = Array.from({ length: COLUMNS }, (_, column) => {
  const left = (column / COLUMNS) * 100;
  const right = ((column + 1) / COLUMNS) * 100;
  const tearLeft = column === 0 ? 50 : 30 + noise(column) * 40;
  const tearRight = column === COLUMNS - 1 ? 50 : 30 + noise(column + 1) * 40;
  return [
    [
      [left, 0],
      [right, 0],
      [left, tearLeft],
    ],
    [
      [right, 0],
      [right, tearRight],
      [left, tearLeft],
    ],
    [
      [left, tearLeft],
      [right, tearRight],
      [left, 100],
    ],
    [
      [right, tearRight],
      [right, 100],
      [left, 100],
    ],
  ];
})
  .flat()
  .map((points, index) => {
    const centerX = points.reduce((sum, point) => sum + point[0], 0) / 3;
    const centerY = points.reduce((sum, point) => sum + point[1], 0) / 3;
    return {
      clipPath: `polygon(${points.map(([x, y]) => `${x}% ${y}%`).join(", ")})`,
      originX: centerX / 100,
      originY: centerY / 100,
      startX: (centerX / 100) * WIDTH,
      detach: (centerX / 100) * FEED_END * 0.92,
      driftX: -24 - noise(index + 11) * 90,
      driftY: (noise(index + 37) - 0.6) * 120,
      spin: (noise(index + 71) - 0.5) * 420,
    };
  });

type Status = "idle" | "shredding" | "deleted" | "restoring";

const Face = () => (
  <span
    className="flex items-center gap-3 rounded-2xl border bg-muted px-3 text-left"
    style={{ width: WIDTH, height: HEIGHT }}
  >
    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-orange-400 text-gray-950">
      <FileText aria-hidden="true" className="size-4" />
    </span>
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="truncate text-sm font-medium text-foreground">
        Brand guide.pdf
      </span>
      <span className="text-xs text-muted-foreground">2.4 MB</span>
    </span>
    <span className="rounded-md bg-orange-400/15 px-1.5 py-0.5 text-xs font-medium text-orange-400">
      PDF
    </span>
  </span>
);

/* A torn piece of the page that breaks off at the slot and flies away. */
const Piece = ({
  piece,
  progress,
}: {
  piece: (typeof PIECES)[number];
  progress: MotionValue<number>;
}) => {
  const flight = useTransform(progress, (p) =>
    Math.min(Math.max((p - piece.detach) / FLIGHT, 0), 1),
  );
  const x = useTransform(flight, (t) => -piece.startX + piece.driftX * t);
  const y = useTransform(flight, (t) => piece.driftY * t + 56 * t * t);
  const rotate = useTransform(flight, (t) => piece.spin * t);
  const scale = useTransform(flight, (t) => 1 - 0.35 * t);
  const opacity = useTransform(flight, [0, 0.01, 0.6, 1], [0, 1, 1, 0]);

  return (
    <motion.span
      className="absolute left-0 top-0 flex"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        originX: piece.originX,
        originY: piece.originY,
      }}
    >
      <span className="relative flex" style={{ clipPath: piece.clipPath }}>
        <Face />
        <span className="absolute inset-0 bg-orange-400/25" />
      </span>
    </motion.span>
  );
};

const HoldToShredButton = () => {
  const reduce = useReducedMotion() ?? false;
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<Status>("idle");
  const progress = useMotionValue(0);
  const control = useRef<AnimationPlaybackControls | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const faceX = useTransform(
    progress,
    (p) => -Math.min(p / FEED_END, 1) * WIDTH,
  );
  const slot = useTransform(progress, [0, 0.05, 0.75, 0.9], [0, 1, 1, 0]);

  const update = (next: Status) => {
    statusRef.current = next;
    setStatus(next);
  };

  useEffect(
    () => () => {
      control.current?.stop();
      clearTimeout(timer.current);
    },
    [],
  );

  const restore = () => {
    update("restoring");
    control.current = animate(progress, 0, {
      duration: reduce ? 0.01 : 0.8,
      ease: [0.45, 0, 0.2, 1],
      onComplete: () => update("idle"),
    });
  };

  const start = () => {
    if (statusRef.current !== "idle") return;
    update("shredding");
    control.current?.stop();
    control.current = animate(progress, 1, {
      duration: HOLD_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        update("deleted");
        timer.current = setTimeout(restore, 1600);
      },
    });
  };

  const release = () => {
    if (statusRef.current !== "shredding") return;
    control.current?.stop();
    update("idle");
    control.current = animate(progress, 0, {
      duration: Math.max(progress.get(), 0.05) * 0.6,
      ease: "easeOut",
    });
  };

  return (
    <div className="flex w-full flex-col items-center gap-4 py-8">
      <motion.div
        className="relative"
        style={{ width: WIDTH, height: HEIGHT }}
        animate={
          status === "shredding" && !reduce ? { y: [0, -1, 1, 0] } : { y: 0 }
        }
        transition={
          status === "shredding"
            ? { duration: 0.14, repeat: Infinity }
            : { duration: 0.1 }
        }
      >
        <div className="relative size-full overflow-hidden rounded-2xl">
          <span className="absolute inset-0 flex items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground">
            {status === "deleted" ? "File deleted" : "Shredding"}
          </span>
          <motion.span
            className="absolute left-0 top-0 flex"
            style={{ x: faceX }}
          >
            <Face />
          </motion.span>
        </div>

        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -left-0.5 -top-2 h-18 w-1 rounded-full bg-foreground"
          style={{ opacity: slot }}
        />

        {!reduce && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
          >
            {PIECES.map((piece) => (
              <Piece key={piece.clipPath} piece={piece} progress={progress} />
            ))}
          </span>
        )}
      </motion.div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onPointerDown={start}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onKeyDown={(event) => {
          if ((event.key === " " || event.key === "Enter") && !event.repeat) {
            event.preventDefault();
            start();
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") release();
        }}
        aria-label="Hold to delete Brand guide.pdf"
        className={cn(
          "relative touch-none select-none overflow-hidden rounded-full px-4 hover:cursor-pointer",
          status === "deleted" &&
            "border-transparent bg-orange-400 text-gray-950 hover:bg-orange-400",
        )}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 origin-right bg-orange-400/40"
          style={{ scaleX: status === "deleted" ? 0 : progress }}
        />
        <span className="relative flex items-center gap-1.5">
          {status === "deleted" ? (
            <Check aria-hidden="true" />
          ) : (
            <Trash2 aria-hidden="true" />
          )}
          {status === "deleted" ? "Deleted" : "Hold to delete"}
        </span>
      </Button>
      <span className="sr-only" aria-live="polite">
        {status === "deleted" ? "File deleted" : ""}
      </span>
    </div>
  );
};

export default HoldToShredButton;
