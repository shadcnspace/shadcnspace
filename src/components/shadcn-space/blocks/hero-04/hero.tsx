"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import BookingBar from "@/components/shadcn-space/blocks/hero-04/booking-bar";
import DaySky from "@/components/shadcn-space/blocks/hero-04/day-sky";
import Navbar, {
  type NavLinkItem,
} from "@/components/shadcn-space/blocks/hero-04/navbar";
import SkyBadge from "@/components/shadcn-space/blocks/hero-04/sky-badge";
import TimeBar from "@/components/shadcn-space/blocks/hero-04/time-bar";
import type {
  Moment,
  Room,
} from "@/components/shadcn-space/blocks/hero-04/data";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const HIGHLIGHT_MS = 1800;
const AUTOPLAY_MS = 5000;

const headline = [
  { text: "Your island stay,", accent: false },
  { text: "made for rest.", accent: true },
];

type HeroProps = {
  navData: NavLinkItem[];
  moments: Moment[];
  rooms: Room[];
};

const Hero04 = ({ navData, moments, rooms }: HeroProps) => {
  const reduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [roomIndex, setRoomIndex] = useState(0);
  const [isHighlighted, setIsHighlighted] = useState(false);

  const isPlaying = true;
  const moment = moments[active];
  const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

  const bookRoom = (index: number) => {
    setRoomIndex(index);
    setIsHighlighted(true);
    sectionRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    if (!isPlaying || reduceMotion) return;
    const id = window.setTimeout(
      () => setActive((active + 1) % moments.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(id);
  }, [active, isPlaying, reduceMotion, moments.length]);

  useEffect(() => {
    if (!isHighlighted) return;
    const id = window.setTimeout(() => setIsHighlighted(false), HIGHLIGHT_MS);
    return () => window.clearTimeout(id);
  }, [isHighlighted]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="A day at the resort"
        className="relative bg-neutral-950"
      >
        <div className="sticky top-0 isolate flex h-svh min-h-160 flex-col overflow-hidden text-white">
          <div className="absolute inset-0 -z-10">
            {/* All pictures stay mounted, so one fades into the next without a blank frame */}
            {moments.map((item, index) => (
              <motion.img
                key={item.id}
                src={item.image}
                alt={index === active ? item.alt : ""}
                initial={false}
                animate={{
                  opacity: index === active ? 1 : 0,
                  scale: index === active || reduceMotion ? 1 : 1.06,
                }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="absolute inset-0 size-full object-cover"
              />
            ))}

            <DaySky
              active={active}
              isCovered={false}
              reduceMotion={reduceMotion}
            />

            <div className="absolute inset-0 bg-linear-to-r from-black/65 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-black/35" />
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col">
            <Navbar navData={navData} onBook={() => bookRoom(roomIndex)} />

            <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col justify-end gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 lg:px-16">
              <div className="flex min-w-0 flex-col items-start gap-3 md:gap-5">
                <SkyBadge place="Solmara Lagoon" />

                <h1
                  className="text-4xl leading-none font-semibold sm:text-5xl lg:text-7xl"
                >
                  {headline.map((line, index) => (
                    <span
                      key={line.text}
                      className="block overflow-hidden pb-2"
                    >
                      <motion.span
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 1.1,
                          ease: EASE,
                          delay: 0.3 + index * 0.16,
                        }}
                        className={cn(
                          "block",
                          line.accent && "text-amber-300",
                        )}
                      >
                        {line.text}{" "}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <div
                  aria-live={reduceMotion ? "polite" : "off"}
                  className="grid"
                >
                  <AnimatePresence initial={false}>
                    <motion.p
                      key={moment.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="col-start-1 row-start-1 text-sm text-white/90 md:text-base"
                    >
                      <span className="font-semibold">{moment.title}.</span>{" "}
                      {moment.note}.
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
              className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 pb-4 md:px-8 md:pb-5 lg:px-16"
            >
              <TimeBar
                moments={moments}
                active={active}
                isPlaying={isPlaying}
                reduceMotion={reduceMotion}
                duration={AUTOPLAY_MS / 1000}
                onSelect={setActive}
              />
              <BookingBar
                rooms={rooms}
                roomIndex={roomIndex}
                onRoomChange={setRoomIndex}
                isHighlighted={isHighlighted}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Hero04;
