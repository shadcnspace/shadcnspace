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
import { RotateCcw, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { cn } from "@/lib/utils";

export interface TearTicketProps {
  id: string;
  title: string;
  venue: string;
  time: string;
  seat: string;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
  onRedeem?: (id: string) => void;
  onReset?: (id: string) => void;
  className?: string;
}

const TEAR_AT = 96;
const TEAR_FULL = 180;
const SPRING = { type: "spring", stiffness: 320, damping: 26 } as const;

/* A jagged edge: points alternate in and out down the full height. */
const teeth = (height: number) => {
  const points: string[] = ["M0 0"];
  for (let y = 0; y <= height; y += 8)
    points.push(`L${y % 16 === 0 ? 2 : 7} ${y}`);
  points.push(`L0 ${height} Z`);
  return points.join(" ");
};

const notch = (corner: "right" | "left") => {
  const x = corner === "right" ? "100%" : "0";
  const holes = `radial-gradient(circle 9px at ${x} 0, transparent 8.5px, #000 9px), radial-gradient(circle 9px at ${x} 100%, transparent 8.5px, #000 9px)`;
  return {
    maskImage: holes,
    WebkitMaskImage: holes,
    maskComposite: "intersect",
    WebkitMaskComposite: "source-in",
  } as const;
};

const Barcode = () => (
  <span aria-hidden="true" className="flex h-full items-center gap-0.5">
    {Array.from({ length: 18 }, (_, index) => (
      <span
        key={index}
        className="h-full bg-foreground"
        style={{ width: index % 3 === 0 ? 3 : index % 2 === 0 ? 2 : 1 }}
      />
    ))}
  </span>
);

export const TearTicket = ({
  id,
  title,
  venue,
  time,
  seat,
  index = 0,
  onRedeem,
  onReset,
  className,
}: TearTicketProps) => {
  const reduce = useReducedMotion() ?? false;
  const [torn, setTorn] = useState(false);
  const [touched, setTouched] = useState(false);
  const x = useMotionValue(0);
  const flight = useMotionValue(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const lift = useTransform(x, [0, TEAR_FULL], [0, 1], { clamp: true });
  const rotate = useTransform(
    [lift, flight],
    ([a, b]: number[]) => a * 22 + b * 40,
  );
  const rise = useTransform(
    [lift, flight],
    ([a, b]: number[]) => -a * 8 + b * 150,
  );
  const fade = useTransform(flight, [0, 0.8, 1], [1, 1, 0]);
  const edge = useTransform(x, [0, 24], [0, 1], { clamp: true });
  const seam = useTransform(x, [0, 24], [1, 0], { clamp: true });

  /* Until someone grabs the stub, it tugs a little now and then. */
  useEffect(() => {
    if (touched || torn || reduce) return;
    const tug = () =>
      animate(x, [0, 16, 0], { duration: 0.8, ease: "easeInOut" });
    const first = window.setTimeout(tug, 1500 + index * 500);
    const loop = window.setInterval(tug, 5200);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
    };
  }, [touched, torn, reduce, index, x]);

  const tear = () => {
    if (torn) return;
    setTouched(true);
    setTorn(true);
    if (reduce) {
      flight.set(1);
    } else {
      animate(x, TEAR_FULL + 120, { duration: 0.45, ease: [0.16, 1, 0.3, 1] });
      animate(flight, 1, { duration: 0.8, ease: "easeIn" });
    }
    timer.current = setTimeout(() => onRedeem?.(id), 450);
  };

  const reset = () => {
    setTorn(false);
    animate(flight, 0, { duration: 0 });
    x.set(0);
    onReset?.(id);
  };

  const release = () => {
    if (x.get() > TEAR_AT) tear();
    else animate(x, 0, reduce ? { duration: 0.1 } : SPRING);
  };

  return (
    <motion.div
      role="listitem"
      className={cn("relative h-26", className)}
      initial={reduce ? false : { opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0, y: reduce ? 0 : torn ? [0, 3, -1, 0] : 0 }}
      whileHover={reduce || torn ? undefined : { y: -2 }}
      transition={{
        opacity: { duration: 0.5, delay: index * 0.12 },
        x: { duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 0.35, delay: torn ? 0.3 : 0 },
      }}
    >
      <div
        className="absolute inset-y-0 left-0 right-28 rounded-l-2xl border border-r-0 border-border bg-card"
        style={notch("right")}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5 bg-orange-400"
        />
        <Item className="h-full flex-nowrap rounded-none border-0 py-0 pr-4 pl-6">
          <ItemContent className="min-w-0 gap-1">
            <ItemDescription className="flex items-center gap-1.5 text-xs">
              <Ticket aria-hidden="true" className="size-3.5" />
              Admit one
            </ItemDescription>
            <ItemTitle className="text-base font-semibold">{title}</ItemTitle>
            <ItemDescription className="line-clamp-1">
              {venue} · {time}
            </ItemDescription>
          </ItemContent>
        </Item>
      </div>

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 8 104"
        preserveAspectRatio="none"
        className="absolute inset-y-0 right-28 h-full w-2 fill-card stroke-border"
        style={{ opacity: edge, translateX: "100%", transformOrigin: "left" }}
      >
        <path
          d={teeth(104)}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>

      <motion.span
        aria-hidden="true"
        className="absolute inset-y-4 right-28 border-l-2 border-dashed border-border"
        style={{ opacity: seam }}
      />

      <motion.div
        drag={torn ? false : "x"}
        dragConstraints={{ left: 0, right: TEAR_FULL + 40 }}
        dragElastic={0}
        dragMomentum={false}
        onDragStart={() => setTouched(true)}
        onDragEnd={release}
        style={{
          x,
          rotate,
          y: rise,
          opacity: fade,
          transformOrigin: "0% 100%",
        }}
        aria-hidden={torn}
        className={cn(
          "absolute inset-y-0 right-0 w-28 touch-pan-y rounded-r-2xl border border-l-0 border-border bg-card",
          torn ? "pointer-events-none" : "cursor-grab active:cursor-grabbing",
        )}
      >
        <div className="size-full" style={notch("left")}>
          <Item className="size-full flex-col flex-nowrap justify-between rounded-none border-0 py-3 pr-2 pl-3">
            <ItemContent className="flex-none items-center gap-0">
              <ItemDescription className="text-xs">Seat</ItemDescription>
              <ItemTitle className="text-lg font-semibold tabular-nums">
                {seat}
              </ItemTitle>
            </ItemContent>
            <div className="h-7">
              <Barcode />
            </div>
          </Item>
        </div>
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 8 104"
          preserveAspectRatio="none"
          className="absolute inset-y-0 right-full h-full w-2 -scale-x-100 fill-card stroke-border"
          style={{ opacity: edge }}
        >
          <path
            d={teeth(104)}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </motion.svg>
      </motion.div>

      <AnimatePresence>
        {torn && (
          <motion.span
            key="stamp"
            aria-hidden="true"
            className="absolute top-1/2 right-32 -translate-y-1/2 rounded-md border-2 border-orange-400 px-2.5 py-0.5 text-sm font-semibold text-orange-400"
            initial={reduce ? false : { scale: 2.4, opacity: 0, rotate: -26 }}
            animate={{ scale: 1, opacity: 1, rotate: -12 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { delay: 0.28, type: "spring", stiffness: 520, damping: 17 }
            }
          >
            Redeemed
          </motion.span>
        )}
      </AnimatePresence>

      <ItemActions className="absolute right-32 bottom-2">
        {torn ? (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={reset}
            className="cursor-pointer text-muted-foreground"
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={tear}
            aria-label={`Redeem ticket: ${title}`}
            className="cursor-pointer text-muted-foreground"
          >
            Redeem
          </Button>
        )}
      </ItemActions>
    </motion.div>
  );
};

const tickets: Omit<TearTicketProps, "onRedeem" | "onReset">[] = [
  {
    id: "market",
    title: "Night market",
    venue: "Hall B",
    time: "Sat 20:00",
    seat: "14B",
  },
  {
    id: "film",
    title: "Open air film",
    venue: "Rooftop",
    time: "Sun 21:30",
    seat: "08A",
  },
  {
    id: "talk",
    title: "Design talk",
    venue: "Studio 3",
    time: "Mon 18:00",
    seat: "22C",
  },
];

const TearTickets = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <ItemGroup className="gap-4">
        {tickets.map((ticket, position) => (
          <TearTicket
            key={ticket.id}
            {...ticket}
            index={position}
            onRedeem={() => setCount((value) => value + 1)}
            onReset={() => setCount((value) => Math.max(value - 1, 0))}
          />
        ))}
      </ItemGroup>
      <p
        aria-live="polite"
        className="text-center text-xs text-muted-foreground"
      >
        {count === 0
          ? "Pull a stub to the right to tear it off."
          : `${count} of ${tickets.length} tickets redeemed.`}
      </p>
    </div>
  );
};

export default TearTickets;
