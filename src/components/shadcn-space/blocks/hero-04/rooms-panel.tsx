"use client";

import { useRef, type RefObject } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Room } from "@/components/shadcn-space/blocks/hero-04/data";

const EASE = [0.22, 1, 0.36, 1] as const;

type RoomsPanelProps = {
  panelRef: RefObject<HTMLDivElement | null>;
  rooms: Room[];
  onBook: (index: number) => void;
};

// A dark sheet slides up over the hero and stays pinned while page scroll moves the rooms sideways
const RoomsPanel = ({ panelRef, rooms, onBook }: RoomsPanelProps) => {
  const rowRef = useRef<HTMLUListElement>(null);
  // 0 when the sheet is fully up, 1 when the pinned stretch ends
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useMotionValueEvent(progress, "change", (value) => {
    const row = rowRef.current;
    if (!row) return;
    // Keep a short rest on the first and the last card
    const travel = Math.min(1, Math.max(0, (value - 0.05) / 0.9));
    row.scrollLeft = travel * (row.scrollWidth - row.clientWidth);
  });

  return (
    <div ref={panelRef} className="relative z-10">
      <div className="pointer-events-none sticky top-0 flex h-svh min-h-160 flex-col justify-end">
        <div className="pointer-events-auto flex flex-col gap-5 rounded-t-3xl bg-background py-6 text-foreground md:mx-4 md:gap-8 md:py-10">
          <div className="mx-auto flex w-full max-w-336 flex-wrap items-end justify-between gap-3 px-4 md:px-8 lg:px-12">
            <h2 className={"text-4xl leading-none font-semibold md:text-6xl"}>
              Stay close to the water
            </h2>
            <a
              href="#"
              className="group flex items-center gap-2 border-b border-foreground pb-1 text-xs tracking-widest uppercase transition-colors hover:border-muted-foreground hover:text-muted-foreground"
            >
              All rooms and villas
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Hidden overflow: the row moves with page scroll and never shows a scrollbar */}
          <ul
            ref={rowRef}
            aria-label="Rooms"
            className="flex w-full gap-4 overflow-hidden px-4 md:px-8 lg:px-12 2xl:px-36"
          >
            {rooms.map((room, index) => (
              <motion.li
                key={room.id}
                initial={{ opacity: 0, y: 64 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE, delay: index * 0.1 }}
                className="group flex w-72 shrink-0 flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground md:w-96"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.alt}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Badge className="absolute top-3 left-3 bg-white text-neutral-950">
                    {room.view}
                  </Badge>
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <div className="flex flex-col gap-1">
                    <h3 className={"text-2xl font-semibold"}>{room.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {room.maxGuests} sleeps, {room.size}
                    </p>
                  </div>
                  <p className="border-t border-border pt-3 text-sm text-muted-foreground">
                    {room.description}
                  </p>
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                    <p className="text-sm">
                      <span className="font-semibold">${room.price}</span> / night
                    </p>
                    <Button
                      size="sm"
                      onClick={() => onBook(index)}
                      className="group/book cursor-pointer rounded-full px-4"
                    >
                      Book
                      <ArrowRight className="size-4 transition-transform group-hover/book:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll distance for the sideways movement */}
      <div aria-hidden="true" className="h-svh" />
      <div aria-hidden="true" className="h-svh" />
    </div>
  );
};

export default RoomsPanel;
