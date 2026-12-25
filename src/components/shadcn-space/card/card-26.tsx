"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const images = [
  "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-1.webp",
  "https://images.shadcnspace.com/assets/gallery/destinations-1.webp",
  "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-2.webp",
  "https://images.shadcnspace.com/assets/gallery/destinations-2.webp",
  "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-3.webp",
  "https://images.shadcnspace.com/assets/gallery/destinations-3.webp",
  "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-4.webp",
  "https://images.shadcnspace.com/assets/gallery/destinations-4.webp",
  "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-5.webp",
  "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-6.webp",
];

const RADIUS = 280;
const STEP = 360 / images.length;
// Width the full arc needs before it starts scaling down
const RING_WIDTH = 760;
// Degrees per second
const SPEED = 9;
const EDGE_FADE =
  "linear-gradient(to right, transparent, black 10%, black 90%, transparent)";

export default function Card26() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const spinning = playing && !hovered && !reduce;
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const rotate = useMotionValue(0);

  // Keeps one continuous angle, so pausing and resuming never jumps
  useAnimationFrame((_, delta) => {
    if (spinning) rotate.set((rotate.get() + (delta / 1000) * SPEED) % 360);
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / RING_WIDTH));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto h-96 w-full max-w-3xl overflow-hidden"
      style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
    >
      <div
        className="absolute top-full left-1/2 size-0"
        style={{
          marginTop: RADIUS * 0.15 * scale,
          transform: `scale(${scale})`,
        }}
      >
        <motion.div
          className="absolute top-0 left-0 size-0"
          style={{ rotate }}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          {images.map((src, index) => (
            <div
              key={src}
              className="absolute top-0 left-0 size-0"
              style={{
                transform: `rotate(${index * STEP}deg) translateY(-${RADIUS}px)`,
              }}
            >
              <div className="group bg-muted relative -mt-22 -ml-16 h-44 w-32 overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-3 hover:scale-105">
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
                <span className="from-gray-950/70 absolute inset-0 bg-linear-to-t to-transparent" />
                <span className="absolute bottom-2 left-3 text-2xl font-semibold text-white tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-3 text-center">
        <p className="text-foreground text-xl font-semibold">
          Featured collections
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPlaying((value) => !value)}
          aria-pressed={!playing}
          className="cursor-pointer"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? "Pause" : "Play"}
        </Button>
      </div>
    </div>
  );
}
