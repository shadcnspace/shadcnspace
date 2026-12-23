"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { MotionConfig, motion, type PanInfo } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Photo = {
  src: string;
  alt: string;
  caption: string;
};

const PHOTOS: Photo[] = [
  {
    src: "https://images.shadcnspace.com/assets/hero-img/hero-71-img-2.webp",
    alt: "Small boats on a turquoise lake below rocky peaks",
    caption: "Slow morning on the lake",
  },
  {
    src: "https://images.shadcnspace.com/assets/hero-img/hero-71-img-4.webp",
    alt: "Colourful houses on a cliff above the sea",
    caption: "Colours on the cliff",
  },
  {
    src: "https://images.shadcnspace.com/assets/hero-img/hero-71-img-5.webp",
    alt: "White steps leading down to a bright blue sea",
    caption: "Steps down to the blue",
  },
  {
    src: "https://images.shadcnspace.com/assets/hero-img/hero-71-img-1.webp",
    alt: "Mountain peaks above a sea of clouds at sunrise",
    caption: "Above the clouds",
  },
];

const TILTS = [-3, 7, -8, 11];
const OFFSETS = [0, 34, -34, 18];
const LEAVE_X = -640;
const DRAG_DISTANCE = 110;
const DRAG_VELOCITY = 500;

type Carousel05Props = {
  photos?: Photo[];
  className?: string;
};

export default function Carousel05({
  photos = PHOTOS,
  className,
}: Carousel05Props) {
  const total = photos.length;
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [incoming, setIncoming] = useState<number | null>(null);
  const busy = useRef(false);

  const go = (direction: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    const next = (index + direction + total) % total;
    if (direction === 1) setLeaving(index);
    else setIncoming(next);
    setIndex(next);
  };

  const settle = () => {
    setLeaving(null);
    setIncoming(null);
    busy.current = false;
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -DRAG_DISTANCE || info.velocity.x < -DRAG_VELOCITY)
      go(1);
    else if (info.offset.x > DRAG_DISTANCE || info.velocity.x > DRAG_VELOCITY)
      go(-1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn("mx-auto w-full max-w-md", className)}>
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Pinned photos"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="relative w-full overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-ring"
          style={{ aspectRatio: "1 / 1" }}
        >
          {photos.map((photo, position) => {
            const depth = (position - index + total) % total;
            const isLeaving = leaving === position;
            const isIncoming = incoming === position;
            const pose = {
              x: OFFSETS[depth % OFFSETS.length],
              y: depth * 6,
              rotate: TILTS[depth % TILTS.length],
              scale: 1 - depth * 0.03,
              opacity: depth > 2 ? 0 : 1,
            };

            const animate = isLeaving
              ? { ...pose, x: LEAVE_X, rotate: -14, opacity: 1 }
              : isIncoming
                ? { ...pose, x: [LEAVE_X, 0], opacity: 1 }
                : pose;

            const transition = isLeaving
              ? { duration: 0.6, delay: 0.15, ease: "easeIn" as const }
              : isIncoming
                ? { type: "spring" as const, stiffness: 90, damping: 14 }
                : { type: "spring" as const, stiffness: 120, damping: 16 };

            const draggable = depth === 0 && !isLeaving && !isIncoming;

            return (
              <motion.div
                key={photo.src}
                aria-hidden={depth !== 0}
                className={cn(
                  "absolute inset-x-16 inset-y-8 touch-pan-y rounded-xl border border-gray-950/15 bg-white p-3 pb-14",
                  draggable && "cursor-grab active:cursor-grabbing",
                )}
                style={{
                  transformOrigin: "50% 0%",
                  zIndex: isLeaving || isIncoming ? total + 1 : total - depth,
                }}
                initial={false}
                drag={draggable ? "x" : false}
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={handleDragEnd}
                animate={animate}
                transition={transition}
                onAnimationComplete={
                  isLeaving || isIncoming ? settle : undefined
                }
              >
                <img
                  src={photo.src}
                  alt={depth === 0 ? photo.alt : ""}
                  draggable={false}
                  className="size-full select-none rounded-md object-cover"
                />
                <p className="absolute inset-x-3 bottom-0 flex h-14 select-none items-center justify-center truncate text-base font-medium italic text-gray-950">
                  {photo.caption}
                </p>
                <motion.span
                  aria-hidden
                  className="absolute -top-4 left-1/2 -ml-4 size-8 rounded-full border-4 border-gray-950/20 bg-orange-400 bg-clip-padding"
                  initial={false}
                  animate={
                    isLeaving
                      ? { scale: 1.6, y: -18, opacity: 1 }
                      : { scale: 1, y: 0, opacity: depth === 0 ? 1 : 0 }
                  }
                  transition={{ duration: 0.15 }}
                >
                  <span className="absolute left-1 top-1 size-2 rounded-full bg-white/70" />
                </motion.span>
              </motion.div>
            );
          })}
        </div>

        <span className="sr-only" aria-live="polite">
          {photos[index].caption}. {photos[index].alt}
        </span>

        <div className="mt-4 flex items-center justify-center gap-4">
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label="Previous photo"
            onClick={() => go(-1)}
            className="rounded-full hover:cursor-pointer"
          >
            <ArrowLeftIcon />
          </Button>
          <span className="w-12 text-center text-sm tabular-nums text-muted-foreground">
            {index + 1} / {total}
          </span>
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label="Next photo"
            onClick={() => go(1)}
            className="rounded-full hover:cursor-pointer"
          >
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </MotionConfig>
  );
}
