"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Printer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Print {
  image: string;
  alt: string;
  caption: string;
}

const prints: Print[] = [
  { image: "https://images.shadcnspace.com/assets/about/about-us-13-img-3.webp", alt: "Yellow armchair beside a table with a vase", caption: "Bold corner" },
  { image: "https://images.shadcnspace.com/assets/about/about-us-13-img-1.webp", alt: "Bedroom with framed line art above the bed", caption: "Quiet morning" },
  { image: "https://images.shadcnspace.com/assets/about/about-us-13-img-2.webp", alt: "Bright living room with soft furniture", caption: "Sunday light" },
];

const hazy = "grayscale(1) blur(6px) brightness(1.5)";
const clear = "grayscale(0) blur(0px) brightness(1)";
const DEVELOP_SECONDS = 2.4;

const PhotoPrinterCard = () => {
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState<number | null>(null);
  const [printing, setPrinting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const print = () => {
    clearTimeout(timer.current);
    setIndex((value) => (value === null ? 0 : (value + 1) % prints.length));
    setPrinting(true);
    timer.current = setTimeout(() => setPrinting(false), reduce ? 0 : DEVELOP_SECONDS * 1000);
  };

  return (
    <Card className="w-full max-w-sm items-center gap-6 px-6 py-10">
      <div className="relative mx-auto h-80 w-56">
        <AnimatePresence>
          {index !== null && (
            <motion.figure
              key={index}
              className="absolute top-37 left-8 z-0 flex w-40 flex-col gap-2 rounded-lg border border-border bg-white p-2 pb-3 text-gray-950"
              initial={reduce ? false : { y: 0 }}
              animate={{ y: -172 }}
              exit={reduce ? { opacity: 0 } : { x: 150, y: -290, rotate: 16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 16 }}
            >
              <motion.img
                src={prints[index].image}
                alt={prints[index].alt}
                draggable={false}
                className="aspect-4/3 w-full rounded-sm object-cover"
                initial={reduce ? false : { filter: hazy }}
                animate={{ filter: clear }}
                transition={{ duration: reduce ? 0 : DEVELOP_SECONDS, ease: "easeOut" }}
              />
              <figcaption className="px-1 font-mono text-xs">{prints[index].caption}</figcaption>
            </motion.figure>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={print}
          aria-label={index === null ? "Print a photo" : "Print the next photo"}
          className="absolute inset-x-0 bottom-0 z-10 flex h-44 cursor-pointer flex-col items-center justify-between rounded-3xl border border-border bg-gray-950 p-5 text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          whileHover={reduce ? undefined : { y: -3 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span aria-hidden="true" className="h-2 w-40 rounded-full bg-black" />
          <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full border-4 border-white/15 bg-black">
            <span className="size-9 rounded-full border border-white/20 bg-linear-to-br from-white/20 to-transparent" />
          </span>
          <span className="flex w-full items-center justify-between text-xs text-white/70">
            <span className="flex items-center gap-1.5">
              <Printer aria-hidden="true" className="size-3.5" />
              {printing ? "Printing" : "Ready"}
            </span>
            <span className={cn("size-2 rounded-full bg-orange-400 transition-opacity", printing ? "animate-pulse" : "opacity-40")} />
          </span>
        </motion.button>
      </div>

      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-sm font-medium">Photo printer</p>
        <p className="text-xs text-muted-foreground">Press the printer, watch the photo develop</p>
      </div>
      <span className="sr-only" aria-live="polite">
        {printing ? "Printing" : index !== null ? `Printed: ${prints[index].caption}` : ""}
      </span>
    </Card>
  );
};

export default PhotoPrinterCard;
