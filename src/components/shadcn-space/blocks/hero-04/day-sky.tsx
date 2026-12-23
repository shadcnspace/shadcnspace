"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CloudSun, MoonStar, Sun, Sunrise, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";

const stars = [
  "top-1/12 left-1/12",
  "top-1/6 left-1/4",
  "top-1/12 left-2/5",
  "top-1/4 left-1/2",
  "top-1/12 left-3/5",
  "top-1/5 left-3/4",
  "top-1/3 left-5/6",
  "top-1/12 left-11/12",
  "top-1/3 left-1/6",
  "top-2/5 left-2/3",
  "top-1/6 left-7/8",
  "top-2/5 left-1/3",
];

// How far along the arc the sun or moon stands at each moment, from 0 (left) to 1 (right)
const places = [0.1, 0.3, 0.5, 0.7, 0.88];
// The icon on the arc for each moment, in the same order
const orbs = [
  {
    icon: Sunrise,
    color: "text-amber-300",
  },
  {
    icon: Sun,
    color: "text-amber-300",
  },
  {
    icon: CloudSun,
    color: "text-orange-400",
  },
  { icon: Sunset, color: "text-red-500" },
  {
    icon: MoonStar,
    color: "text-sky-400",
  },
];
// Points taken along the curve, so the movement follows the line
const SAMPLES = 16;

// The height of the arc, in percent from the top, at a place along it
const heightAt = (place: number) => 100 - 400 * place * (1 - place);

type DaySkyProps = {
  active: number;
  isCovered: boolean;
  reduceMotion: boolean;
};

// Stars at night, and a dotted arc that carries a sun or moon icon across the sky
const DaySky = ({ active, isCovered, reduceMotion }: DaySkyProps) => {
  const isNight = active === places.length - 1;
  const orb = orbs[active] ?? orbs[0];
  const Icon = orb.icon;
  const [move, setMove] = useState({
    from: places[active],
    to: places[active],
    day: 0,
  });

  if (move.to !== places[active]) {
    // After the night a new day begins: appear on the left instead of travelling back
    const isNewDay = active === 0 && move.to === places[places.length - 1];
    setMove({
      from: isNewDay ? places[active] : move.to,
      to: places[active],
      day: isNewDay ? move.day + 1 : move.day,
    });
  }

  const path = Array.from(
    { length: SAMPLES + 1 },
    (_, index) => move.from + ((move.to - move.from) * index) / SAMPLES,
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        initial={false}
        animate={{ opacity: isNight ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0"
      >
        {stars.map((star, index) => (
          <motion.span
            key={star}
            animate={reduceMotion ? undefined : { opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 2 + (index % 3),
              repeat: Infinity,
              delay: index * 0.2,
            }}
            className={cn("absolute size-0.5 rounded-full bg-white", star)}
          />
        ))}
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: isCovered ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="absolute top-28 right-8 left-1/2 h-64 max-md:hidden lg:right-16"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="size-full overflow-visible text-white/60"
        >
          <path
            d="M 0 100 Q 50 -100 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="1 9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <motion.span
          key={move.day}
          initial={{
            opacity: 0,
            left: `${places[0] * 100}%`,
            top: `${heightAt(places[0])}%`,
          }}
          animate={{
            opacity: 1,
            left: path.map((place) => `${place * 100}%`),
            top: path.map((place) => `${heightAt(place)}%`),
          }}
          transition={{ duration: reduceMotion ? 0 : 1.6, ease: "easeInOut" }}
          className="absolute flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <span
            className={cn(
              "relative flex size-12 items-center justify-center drop-shadow-lg transition-colors duration-1000",
              orb.color,
            )}
          >
            <AnimatePresence initial={false}>
              <motion.span
                key={active}
                initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.4, rotate: 90 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute"
              >
                <Icon className="size-10 fill-current/20" strokeWidth={1.75} />
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.span>
      </motion.div>
    </div>
  );
};

export default DaySky;
