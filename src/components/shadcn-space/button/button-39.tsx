"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "done";

type ParachuteDownloadProps = {
  duration?: number;
  onDownload?: (
    reportProgress: (percent: number) => void,
    signal: AbortSignal,
  ) => Promise<void>;
};

const BAR_LEFT = 14;
const BAR_RIGHT = 52;
const BAR_BOTTOM = 24;
const BAR_HEIGHT = 6;
const PARACHUTE_HEIGHT = 36;

const Parachute = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 28 42"
    className="size-full overflow-visible"
    aria-hidden="true"
  >
    <g
      className="transition-transform duration-500 ease-out motion-reduce:transition-none"
      style={{
        transformOrigin: "14px 12px",
        transform: open ? "scale(1)" : "scale(0, 0.2)",
      }}
    >
      <path
        className="fill-orange-400"
        d="M2 12 C2 4, 26 4, 26 12 C22 9.5, 18 9.5, 14 12 C10 9.5, 6 9.5, 2 12 Z"
      />
      <path
        className="fill-amber-300"
        d="M9.5 5.4 C12.5 4.6, 15.5 4.6, 18.5 5.4 C17.6 8, 16.2 10.2, 14 12 C11.8 10.2, 10.4 8, 9.5 5.4 Z"
      />
    </g>
    <path
      className={cn(
        "fill-none stroke-muted-foreground transition-opacity duration-300",
        open ? "opacity-100" : "opacity-0",
      )}
      strokeWidth={1}
      d="M2.5 12 L12 26 M14 12 L14 26 M25.5 12 L16 26"
    />
    <path
      className="fill-none stroke-blue-500"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14 27v10M10 33l4 4 4-4"
    />
  </svg>
);

const DownloadButton = ({
  duration = 4000,
  onDownload,
}: ParachuteDownloadProps) => {
  const [status, setStatus] = useState<Status>("idle");
  const [cancelled, setCancelled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [chute, setChute] = useState({ x: 0, y: 0, rotate: 0 });
  const [canopyOpen, setCanopyOpen] = useState(false);
  const [pulse, setPulse] = useState(false);

  const mainRef = useRef<HTMLButtonElement>(null);
  const targetRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const reduceMotionRef = useRef(false);

  const isLoading = status === "loading";
  const isDone = status === "done";

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    if (status !== "loading") return;

    const reduce = reduceMotionRef.current;
    const start = performance.now();
    let last = start;
    let shown = 0;
    let frame = 0;
    let landTimer: ReturnType<typeof setTimeout> | undefined;
    const openTimer = setTimeout(() => setCanopyOpen(true), reduce ? 0 : 280);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (onDownload) {
        const target = targetRef.current;
        shown = reduce
          ? target
          : Math.min(
              target,
              shown + (target - shown) * (1 - Math.exp(-dt * 6)) + dt * 4,
            );
      } else {
        shown = Math.min(
          100,
          (Math.max(0, now - start - 350) / duration) * 100,
        );
      }

      const el = mainRef.current;
      if (el) {
        const p = shown / 100;
        const t = (now - start) / 1000;
        const trackWidth = el.clientWidth - BAR_LEFT - BAR_RIGHT;
        const calm = 1 - p ** 3 * 0.7;
        const sway = reduce ? 0 : Math.sin(t * 2.4) * 7 * calm;
        const bob = reduce ? 0 : Math.sin(t * 4.8) * 1.2 * calm;
        const landY =
          el.clientHeight - BAR_BOTTOM - BAR_HEIGHT - PARACHUTE_HEIGHT;
        setChute({
          x: Math.min(
            BAR_LEFT + trackWidth - 26,
            BAR_LEFT + (trackWidth - 14) * p - 12 + sway * 0.4,
          ),
          y: 2 + (landY - 2) * p ** 0.8 + bob,
          rotate: sway,
        });
      }
      setProgress(shown);

      const complete =
        shown >= 99.95 && (!onDownload || targetRef.current >= 100);
      if (complete) {
        setProgress(100);
        setCanopyOpen(false);
        landTimer = setTimeout(() => {
          setStatus("done");
          setPulse(true);
          requestAnimationFrame(() =>
            requestAnimationFrame(() => setPulse(false)),
          );
        }, 350);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(openTimer);
      clearTimeout(landTimer);
    };
  }, [status, duration, onDownload]);

  const startDownload = () => {
    setCancelled(false);
    setProgress(0);
    setCanopyOpen(false);
    targetRef.current = 0;
    setStatus("loading");

    if (onDownload) {
      const controller = new AbortController();
      abortRef.current = controller;
      onDownload((percent) => {
        targetRef.current = Math.max(0, Math.min(100, percent));
      }, controller.signal)
        .then(() => {
          targetRef.current = 100;
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          setCanopyOpen(false);
          setStatus("idle");
          setCancelled(true);
        });
    }
  };

  const cancelDownload = () => {
    abortRef.current?.abort();
    setCanopyOpen(false);
    setStatus("idle");
    setCancelled(true);
    setProgress(0);
    mainRef.current?.focus();
  };

  const handleMainClick = () => {
    if (status === "idle") startDownload();
    else if (status === "done") {
      setStatus("idle");
      setProgress(0);
    }
  };

  const title = isDone
    ? "Downloaded"
    : cancelled
      ? "Download cancelled"
      : "Download";
  const meta = !isDone && cancelled ? "Click to try again" : null;
  const announcement = isLoading
    ? "Downloading"
    : isDone
      ? "Download complete"
      : cancelled
        ? "Download cancelled"
        : "";

  return (
    <div
      className={cn(
        "relative max-w-full transition-all duration-500 ease-out motion-reduce:transition-none",
        isLoading ? "h-20 w-60" : cancelled ? "h-14 w-48" : "h-11 w-36",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-xl border-2 border-teal-400 transition-all ease-out motion-reduce:hidden",
          pulse
            ? "scale-100 opacity-50 duration-0"
            : "scale-x-105 scale-y-125 opacity-0 duration-700",
        )}
      />

      <Button
        ref={mainRef}
        variant="outline"
        onClick={handleMainClick}
        aria-busy={isLoading}
        className={cn(
          "absolute inset-0 h-full w-full hover:cursor-pointer overflow-hidden text-left font-normal duration-300 hover:border-sky-400/40 hover:bg-background active:scale-97 motion-reduce:transition-none",
          isLoading ? "cursor-progress rounded-2xl" : "rounded-xl",
          isDone &&
            "border-teal-400/40 bg-teal-400/5 hover:border-teal-400/40 hover:bg-teal-400/5",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute bottom-6 left-3.5 right-13 h-1.5 origin-left overflow-hidden rounded-full bg-sky-400/15 transition-transform duration-500 ease-out motion-reduce:transition-none",
            isLoading ? "scale-x-100" : "scale-x-0",
          )}
        >
          <span
            className="absolute inset-0 bg-linear-to-r from-sky-400/50 via-sky-400 to-blue-500"
            style={{ clipPath: `inset(0 ${100 - progress}% 0 0 round 9999px)` }}
          />
        </span>

        <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 px-3">
          <span
            aria-hidden="true"
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-full border-2 transition-all duration-500 ease-out motion-reduce:transition-none",
              isLoading ? "scale-0 opacity-0" : "scale-100 opacity-100",
              isDone
                ? "border-teal-400 bg-teal-400"
                : cancelled
                  ? "border-destructive bg-destructive/10"
                  : "border-sky-400 bg-sky-400/10",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn(
                "size-4 transition-transform duration-300 motion-reduce:transition-none",
                !isDone && "group-hover/button:translate-y-0.5",
              )}
            >
              <path
                d="M12 5v11M7 11l5 5 5-5"
                className={cn(
                  "transition-opacity duration-200",
                  isDone ? "opacity-0" : "opacity-100",
                  cancelled ? "stroke-destructive" : "stroke-blue-500",
                )}
              />
              <path
                d="M6 12.5l4 4 8-9"
                className="stroke-gray-950"
                style={{
                  strokeDasharray: 24,
                  strokeDashoffset: isDone ? 0 : 24,
                  transition: "stroke-dashoffset 0.5s ease-out 0.15s",
                }}
              />
            </svg>
          </span>

          <span
            className={cn(
              "flex min-w-0 flex-col items-center gap-0.5 text-center transition-all duration-500 ease-in-out motion-reduce:transition-none",
              isLoading
                ? "scale-95 opacity-0 blur-md"
                : "scale-100 opacity-100 blur-none",
            )}
          >
            <span className="text-sm font-medium whitespace-nowrap text-foreground">
              {title}
            </span>
            {meta && (
              <span className="truncate text-xs text-muted-foreground">
                {meta}
              </span>
            )}
          </span>
        </span>

        <span
          aria-hidden="true"
          className={cn(
            "absolute bottom-1.5 left-3.5 right-13 text-center text-xs font-medium text-blue-500 tabular-nums transition-all duration-500 motion-reduce:transition-none",
            isLoading ? "opacity-100 blur-none" : "opacity-0 blur-sm",
          )}
        >
          {Math.floor(progress)}%
        </span>

        <span
          aria-hidden="true"
          className={cn(
            "absolute left-0 top-0 h-9 w-6 transition-opacity duration-300",
            isLoading ? "opacity-100" : "opacity-0",
          )}
          style={{
            transform: `translate(${chute.x}px, ${chute.y}px) rotate(${chute.rotate}deg)`,
            transformOrigin: "50% 10%",
          }}
        >
          <Parachute open={canopyOpen} />
        </span>
      </Button>

      <Button
        variant="outline"
        size="icon"
        onClick={cancelDownload}
        aria-label="Cancel download"
        inert={!isLoading}
        className={cn(
          "absolute right-2.5 top-2.5 size-8 hover:cursor-pointer rounded-full text-muted-foreground duration-300 hover:border-orange-400/40 hover:bg-orange-400/10 hover:text-orange-400 motion-reduce:transition-none",
          isLoading
            ? "scale-100 opacity-100 blur-none"
            : "pointer-events-none scale-75 opacity-0 blur-sm",
        )}
      >
        <X />
      </Button>

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
};

export default DownloadButton;
