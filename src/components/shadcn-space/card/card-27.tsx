"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react";
import { HeartIcon, MapPinIcon, RotateCcwIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const places = [
  { id: 1, name: "Santorini", country: "Greece", price: "$1,240", image: "https://images.shadcnspace.com/assets/gallery/destinations-1.webp" },
  { id: 2, name: "Kyoto", country: "Japan", price: "$1,580", image: "https://images.shadcnspace.com/assets/gallery/destinations-2.webp" },
  { id: 3, name: "Banff", country: "Canada", price: "$980", image: "https://images.shadcnspace.com/assets/gallery/destinations-3.webp" },
  { id: 4, name: "Amalfi", country: "Italy", price: "$1,320", image: "https://images.shadcnspace.com/assets/gallery/destinations-4.webp" },
];

type Place = (typeof places)[number];
const THRESHOLD = 110;

function SwipeCard({
  place,
  onDecide,
}: {
  place: Place;
  onDecide: (liked: boolean) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-14, 14]);
  const likeOpacity = useTransform(x, [20, THRESHOLD], [0, 1]);
  const passOpacity = useTransform(x, [-THRESHOLD, -20], [1, 0]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > THRESHOLD) onDecide(true);
    else if (info.offset.x < -THRESHOLD) onDecide(false);
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      className="absolute inset-0 cursor-grab touch-pan-y overflow-hidden rounded-3xl border border-border active:cursor-grabbing"
    >
      <img src={place.image} alt="" draggable={false} className="size-full object-cover" />
      <span className="from-gray-950/80 absolute inset-0 bg-linear-to-t via-transparent to-transparent" />
      <motion.span
        style={{ opacity: likeOpacity }}
        className="absolute top-6 left-6 -rotate-12 rounded-lg border-2 border-teal-400 px-3 py-1 text-lg font-bold tracking-wide text-teal-400 uppercase"
      >
        Like
      </motion.span>
      <motion.span
        style={{ opacity: passOpacity }}
        className="absolute top-6 right-6 rotate-12 rounded-lg border-2 border-orange-400 px-3 py-1 text-lg font-bold tracking-wide text-orange-400 uppercase"
      >
        Pass
      </motion.span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
        <div className="flex flex-col">
          <span className="text-2xl font-semibold">{place.name}</span>
          <span className="flex items-center gap-1 text-sm text-white/80">
            <MapPinIcon className="size-3.5" />
            {place.country}
          </span>
        </div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur-sm">
          from {place.price}
        </span>
      </div>
    </motion.div>
  );
}

export default function Card27() {
  const reduce = useReducedMotion();
  const [stack, setStack] = useState(places);
  const [exit, setExit] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);

  const decide = (isLiked: boolean) => {
    const top = stack[0];
    if (!top) return;
    setExit(isLiked ? 1 : -1);
    if (isLiked) setLiked((current) => [...current, top.name]);
    setStack((current) => current.slice(1));
  };

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-5">
      <div className="relative aspect-3/4 w-full">
        {stack.length === 0 ? (
          <div className="flex size-full flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border p-6 text-center">
            <p className="text-foreground text-base font-semibold">You are all caught up</p>
            <p className="text-muted-foreground text-sm">
              {liked.length ? `Saved: ${liked.join(", ")}` : "No places saved this time."}
            </p>
          </div>
        ) : (
          <AnimatePresence custom={exit}>
            {stack
              .slice(0, 3)
              .reverse()
              .map((place, index, visible) => {
                const depth = visible.length - 1 - index;
                const isTop = depth === 0;
                return (
                  <motion.div
                    key={place.id}
                    custom={exit}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ scale: 1 - depth * 0.05, y: depth * 14 }}
                    exit={
                      reduce
                        ? { opacity: 0 }
                        : { x: exit * 420, rotate: exit * 20, opacity: 0, transition: { duration: 0.35 } }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    style={{ zIndex: 10 - depth }}
                  >
                    {isTop ? (
                      <SwipeCard place={place} onDecide={decide} />
                    ) : (
                      <div className="absolute inset-0 overflow-hidden rounded-3xl border border-border">
                        <img src={place.image} alt="" className="size-full object-cover" />
                        <span className="absolute inset-0 bg-gray-950/20" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
          </AnimatePresence>
        )}
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon-lg"
          onClick={() => decide(false)}
          disabled={!stack.length}
          aria-label="Pass"
          className="size-12 cursor-pointer rounded-full text-orange-400 hover:text-orange-400"
        >
          <XIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setStack(places);
            setLiked([]);
          }}
          aria-label="Start over"
          className="text-muted-foreground cursor-pointer rounded-full"
        >
          <RotateCcwIcon />
        </Button>
        <Button
          variant="outline"
          size="icon-lg"
          onClick={() => decide(true)}
          disabled={!stack.length}
          aria-label="Like"
          className="size-12 cursor-pointer rounded-full text-teal-400 hover:text-teal-400"
        >
          <HeartIcon />
        </Button>
      </div>
    </div>
  );
}
