"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookmarkCheck, BookmarkPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

type ReadingListButtonProps = {
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
};

const spring = { type: "spring", stiffness: 380, damping: 22 } as const;

export default function ReadingListButton({
  defaultSaved = false,
  onSavedChange,
}: ReadingListButtonProps) {
  const reduce = useReducedMotion() ?? false;
  const [saved, setSaved] = useState(defaultSaved);

  const toggle = () => {
    const next = !saved;
    setSaved(next);
    onSavedChange?.(next);
  };

  return (
    <Button
      type="button"
      aria-pressed={saved}
      onClick={toggle}
      className="relative h-11 gap-2 overflow-visible rounded-full pr-12 pl-4 text-sm font-semibold hover:cursor-pointer active:scale-97"
    >
      <span className="relative grid size-4.5 place-items-center">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={saved ? "check" : "plus"}
            initial={reduce ? false : { rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={reduce ? undefined : { rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid place-items-center"
          >
            {saved ? (
              <BookmarkCheck className="size-4.5" />
            ) : (
              <BookmarkPlus className="size-4.5" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>

      <span className="relative h-5 overflow-hidden">
        <motion.span
          className="flex flex-col"
          initial={false}
          animate={{ y: saved ? "-50%" : "0%" }}
          transition={reduce ? { duration: 0 } : spring}
        >
          <span className="leading-5">Add to reading list</span>
          <span className="leading-5" aria-hidden={!saved}>
            Saved to reading list
          </span>
        </motion.span>
      </span>

      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-5 -bottom-3 w-4"
        style={{ originY: 0 }}
        initial={false}
        animate={
          saved
            ? reduce
              ? { scaleY: 1, rotate: 0 }
              : { scaleY: [0, 1.08, 1], rotate: [0, 7, -4, 2, 0] }
            : { scaleY: 0, rotate: 0 }
        }
        transition={
          saved && !reduce
            ? {
                scaleY: { duration: 0.45, ease: [0.3, 1.4, 0.5, 1] },
                rotate: { duration: 0.9, delay: 0.25, ease: "easeOut" },
              }
            : { duration: reduce ? 0 : 0.25, ease: "easeIn" }
        }
      >
        <svg
          viewBox="0 0 16 56"
          preserveAspectRatio="none"
          className="size-full"
        >
          <path d="M0 0H16V56L8 49L0 56Z" className="fill-orange-400" />
          <path d="M3 0V50" strokeWidth="1" className="stroke-background/30" />
        </svg>
      </motion.span>
    </Button>
  );
}
