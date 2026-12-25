"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "motion/react";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AddToCartProps = {
  initialCount?: number;
  onAddToCart?: (count: number) => void;
};

const AddToCartButton = ({ initialCount = 0, onAddToCart }: AddToCartProps) => {
  const reduce = useReducedMotion() ?? false;
  const [count, setCount] = useState(initialCount);
  const [added, setAdded] = useState(false);
  const [iconScope, animateIcon] = useAnimate<HTMLSpanElement>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const countRef = useRef(initialCount);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToCart = () => {
    const next = countRef.current + 1;
    countRef.current = next;
    setCount(next);
    setAdded(true);
    onAddToCart?.(next);
    if (!reduce && iconScope.current)
      animateIcon(
        iconScope.current,
        { y: [0, -6, 0], rotate: [0, -12, 0] },
        { duration: 0.45, ease: "easeOut" },
      );
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="relative">
      <Button
        type="button"
        onClick={addToCart}
        className={cn(
          "group/cart relative h-13 rounded-2xl border-0 p-0 pb-1.5 hover:cursor-pointer focus-visible:ring-foreground/40 active:not-aria-[haspopup]:translate-y-0",
          "bg-transparent hover:bg-transparent",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-1.5 bottom-0 overflow-hidden rounded-2xl transition-colors duration-300",
            added ? "bg-teal-400" : "bg-amber-300",
          )}
        >
          <span className="absolute inset-0 bg-gray-950/30" />
        </span>
        <span
          className={cn(
            "relative flex h-11.5 items-center rounded-2xl px-5.5 text-base font-bold text-gray-950 transition duration-150 ease-out group-hover/cart:-translate-y-0.5 group-active/cart:translate-y-1.5 group-active/cart:duration-75 motion-reduce:transition-none",
            added ? "bg-teal-400" : "bg-amber-300",
          )}
        >
          <span className="inline-grid">
            <span
              className={cn(
                "col-start-1 row-start-1 inline-flex items-center gap-2 transition duration-300 ease-out motion-reduce:transition-none",
                added && "-translate-y-3.5 opacity-0",
              )}
            >
              <span ref={iconScope} className="inline-flex">
                <ShoppingCart className="size-4.5" strokeWidth={2.2} />
              </span>
              Add to cart
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition duration-300 ease-out motion-reduce:transition-none",
                !added && "translate-y-3.5 opacity-0",
              )}
            >
              <Check className="size-4.5" strokeWidth={3} />
              Added
            </span>
          </span>
        </span>
      </Button>

      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            aria-hidden="true"
            initial={reduce ? false : { scale: 0.4 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 14 }}
            className="absolute -top-2 -right-2 grid h-5.5 min-w-5.5 place-items-center rounded-full border-2 border-background bg-foreground px-1 text-xs font-bold text-background tabular-nums"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>

      <span className="sr-only" aria-live="polite">
        {count > 0 ? `${count} in cart` : ""}
      </span>
    </div>
  );
};

export default AddToCartButton;
