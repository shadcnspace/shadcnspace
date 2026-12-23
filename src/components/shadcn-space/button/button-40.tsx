"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Scan, ScanFace, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "scanning" | "success" | "failed";

type PayButtonProps = {
  duration?: number;
  onPay?: () => Promise<boolean> | boolean;
};

const WIDTH: Record<Status, number> = {
  idle: 104,
  scanning: 56,
  success: 104,
  failed: 200,
};

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  angle: (i * 30 * Math.PI) / 180,
  distance: [78, 58, 70, 54][i % 4],
}));

const ARIA_LABEL: Record<Status, string> = {
  idle: "Pay",
  scanning: "Verifying payment",
  success: "Paid",
  failed: "Payment declined, try again",
};

const ANNOUNCEMENT: Record<Status, string> = {
  idle: "",
  scanning: "Verifying with Face ID",
  success: "Payment complete",
  failed: "Payment declined. Try again.",
};

const PayButton = ({ duration = 2400, onPay }: PayButtonProps) => {
  const [status, setStatus] = useState<Status>("idle");
  const [label, setLabel] = useState<Status | null>("idle");
  const [rippleKey, setRippleKey] = useState(0);
  const [resultKey, setResultKey] = useState(0);
  const reduce = useReducedMotion();

  const attemptRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const timers = timersRef.current;
    return () => {
      mountedRef.current = false;
      timers.forEach(clearTimeout);
    };
  }, []);

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  const finish = (ok: boolean) => {
    if (!mountedRef.current) return;
    const next = ok ? "success" : "failed";
    setStatus(next);
    setResultKey((k) => k + 1);
    later(() => setLabel(next), reduce ? 0 : 250);
  };

  const startPayment = () => {
    setLabel(null);
    setRippleKey((k) => k + 1);
    setStatus("scanning");
    const started = performance.now();

    const result = onPay
      ? Promise.resolve()
          .then(onPay)
          .catch(() => false)
      : Promise.resolve(attemptRef.current++ % 2 === 0);

    result.then((ok) => {
      const wait = Math.max(0, duration - (performance.now() - started));
      later(() => finish(ok), wait);
    });
  };

  const handleClick = () => {
    if (status === "scanning") return;
    if (status === "success") {
      setStatus("idle");
      setLabel("idle");
      return;
    }
    startPayment();
  };

  const isScanning = status === "scanning";
  const isSuccess = status === "success";
  const isFailed = status === "failed";
  const loop = reduce ? undefined : Infinity;

  return (
    <div className="relative grid h-14 w-52 place-items-center">
      <AnimatePresence>
        {isScanning && (
          <motion.span
            key="glow"
            aria-hidden="true"
            className="pointer-events-none absolute size-14 rounded-full bg-sky-400"
            initial={{ opacity: 0, scale: 1 }}
            animate={
              reduce
                ? { opacity: 0 }
                : { opacity: [0, 0.22, 0], scale: [1, 1.35, 1] }
            }
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{
              duration: 1.1,
              delay: 0.4,
              repeat: loop,
              ease: "easeInOut",
            }}
          />
        )}
        {isScanning && (
          <motion.svg
            key="orbit"
            viewBox="0 0 72 72"
            aria-hidden="true"
            className="pointer-events-none absolute size-18"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.2 } }}
            transition={{
              delay: reduce ? 0 : 0.35,
              type: "spring",
              stiffness: 300,
              damping: 18,
            }}
          >
            <circle
              cx="36"
              cy="36"
              r="33"
              fill="none"
              strokeWidth={2.5}
              className="stroke-sky-400/20"
            />
            <motion.circle
              cx="36"
              cy="36"
              r="33"
              fill="none"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeDasharray="40 200"
              className="stroke-sky-400"
              style={{ originX: "50%", originY: "50%" }}
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 1, repeat: loop, ease: "linear" }}
            />
          </motion.svg>
        )}
      </AnimatePresence>

      <motion.div
        className="relative h-14"
        initial={false}
        animate={{
          width: WIDTH[status],
          x: isFailed && !reduce ? [0, -5, 5, -5, 5, 0] : 0,
        }}
        transition={{
          width: reduce
            ? { duration: 0 }
            : isScanning
              ? { duration: 0.5, ease: [0.65, 0, 0.35, 1] }
              : { type: "spring", stiffness: 260, damping: 16 },
          x: { duration: 0.45 },
        }}
      >
        {!reduce && rippleKey > 0 && (
          <motion.span
            key={`ripple-${rippleKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-primary"
            initial={{ opacity: 0.5, scaleX: 1, scaleY: 1 }}
            animate={{ opacity: 0, scaleX: 1.15, scaleY: 1.5 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        )}
        {!reduce && resultKey > 0 && (isSuccess || isFailed) && (
          <motion.span
            key={`halo-${resultKey}`}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2",
              isSuccess ? "border-teal-400" : "border-destructive",
            )}
            initial={{ opacity: 0.5, scaleX: 1, scaleY: 1 }}
            animate={{ opacity: 0, scaleX: 1.15, scaleY: 1.5 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          />
        )}

        <Button
          onClick={handleClick}
          aria-busy={isScanning}
          aria-label={ARIA_LABEL[status]}
          className={cn(
            "relative isolate h-full w-full hover:cursor-pointer overflow-hidden rounded-full duration-300",
            isScanning && "cursor-progress hover:bg-primary",
            isSuccess && "bg-teal-400 text-gray-950 hover:bg-teal-400",
            isFailed &&
              "bg-destructive text-background hover:bg-destructive/90",
          )}
        >
          {status === "idle" && !reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 z-10 bg-linear-to-r from-transparent via-primary-foreground/20 to-transparent"
              initial={{ x: "-120%" }}
              animate={{ x: ["-120%", "120%", "120%"] }}
              transition={{
                duration: 3.2,
                times: [0, 0.35, 1],
                delay: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          <span
            aria-hidden="true"
            className="absolute left-4 top-1/2 size-6 -translate-y-1/2"
          >
            {isSuccess || isFailed ? (
              <motion.span
                key={`result-${resultKey}`}
                className="relative grid size-6 place-items-center"
                initial={reduce ? false : { scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
              >
                <Scan className="absolute inset-0 size-6" />
                {isSuccess ? (
                  <Check className="size-3.5" strokeWidth={2.75} />
                ) : (
                  <X className="size-3.5" strokeWidth={2.75} />
                )}
              </motion.span>
            ) : (
              <motion.span
                className={cn(
                  "relative grid size-6 transition-colors duration-300",
                  isScanning && "text-sky-400",
                )}
                animate={
                  isScanning && !reduce ? { scale: [1, 0.9, 1] } : { scale: 1 }
                }
                transition={
                  isScanning
                    ? { duration: 1.1, repeat: loop, ease: "easeInOut" }
                    : { type: "spring", stiffness: 300, damping: 15 }
                }
              >
                <span className="grid size-6 transition-transform duration-300 group-hover/button:scale-110 motion-reduce:transition-none">
                  <ScanFace className="size-6" />
                </span>
                {isScanning && !reduce && (
                  <motion.span
                    className="absolute left-1 right-1 top-1/2 h-px rounded-full bg-sky-400"
                    initial={{ y: -6 }}
                    animate={{ y: 6 }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                  />
                )}
              </motion.span>
            )}
          </span>

          <span
            aria-hidden="true"
            className="absolute left-13 right-4 top-1/2 grid -translate-y-1/2 text-left"
          >
            {(["idle", "success", "failed"] as const).map((key) => (
              <span
                key={key}
                className={cn(
                  "col-start-1 row-start-1 transition-all duration-500 ease-in-out motion-reduce:transition-none",
                  label === key
                    ? "scale-100 opacity-100 blur-none"
                    : "scale-95 opacity-0 blur-md",
                )}
              >
                {key === "idle" && "Pay"}
                {key === "success" && "Paid"}
                {key === "failed" && (
                  <>
                    Declined{" "}
                    <span className="font-normal opacity-85">· Try again</span>
                  </>
                )}
              </span>
            ))}
          </span>
        </Button>
      </motion.div>

      {!reduce && isSuccess && (
        <span
          key={`burst-${resultKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10"
        >
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className={cn(
                "absolute rounded-full",
                i % 2 === 0
                  ? "-left-0.75 -top-0.75 size-1.5 bg-teal-400"
                  : "-left-0.5 -top-0.5 size-1 bg-sky-400",
              )}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1.2 }}
              animate={{
                x: Math.cos(p.angle) * p.distance,
                y: Math.sin(p.angle) * p.distance,
                opacity: [1, 1, 0],
                scale: [1.2, 1, 0.5],
              }}
              transition={{
                duration: 0.9,
                ease: [0.2, 0.8, 0.2, 1],
                opacity: { duration: 0.9, times: [0, 0.65, 1] },
                scale: { duration: 0.9, times: [0, 0.65, 1] },
              }}
            />
          ))}
        </span>
      )}

      <span className="sr-only" aria-live="polite">
        {ANNOUNCEMENT[status]}
      </span>
    </div>
  );
};

export default PayButton;
