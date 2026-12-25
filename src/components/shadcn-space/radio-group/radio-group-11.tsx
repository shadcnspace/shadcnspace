"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const colors = [
  { value: "orange", label: "Orange", swatch: "bg-orange-400" },
  { value: "amber", label: "Amber", swatch: "bg-amber-300" },
  { value: "teal", label: "Teal", swatch: "bg-teal-400" },
  { value: "blue", label: "Blue", swatch: "bg-blue-500" },
  { value: "sky", label: "Sky", swatch: "bg-sky-400" },
];

const sizes = [
  { value: "xs", label: "XS", stock: 4 },
  { value: "s", label: "S", stock: 12 },
  { value: "m", label: "M", stock: 0 },
  { value: "l", label: "L", stock: 2 },
  { value: "xl", label: "XL", stock: 8 },
];

const spring = { type: "spring", stiffness: 500, damping: 34 } as const;

export default function RadioGroup11() {
  const id = useId();
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : spring;
  const [color, setColor] = useState("teal");
  const [size, setSize] = useState("s");

  const selectedColor = colors.find((item) => item.value === color);
  const selectedSize = sizes.find((item) => item.value === size);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-foreground text-sm font-medium">
          Color{" "}
          <span className="text-muted-foreground font-normal">
            {selectedColor?.label}
          </span>
        </p>
        <RadioGroup
          value={color}
          onValueChange={(next) => setColor(next as string)}
          aria-label="Color"
          className="flex flex-wrap gap-3"
        >
          {colors.map((item) => (
            <label
              key={item.value}
              className="has-focus-visible:ring-ring/50 has-focus-visible:ring-3 relative flex size-9 cursor-pointer items-center justify-center rounded-full"
            >
              <RadioGroupItem
                value={item.value}
                aria-label={item.label}
                className="absolute inset-0 z-10 size-full cursor-pointer rounded-none border-0 opacity-0 after:hidden"
              />
              {color === item.value && (
                <motion.span
                  layoutId={`${id}-color-ring`}
                  transition={transition}
                  className="border-foreground absolute inset-0 rounded-full border-2"
                />
              )}
              <motion.span
                animate={{ scale: color === item.value ? 0.85 : 1 }}
                transition={transition}
                className={cn("size-7 rounded-full", item.swatch)}
              />
            </label>
          ))}
        </RadioGroup>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="text-foreground text-sm font-medium">Size</p>
          {selectedSize && selectedSize.stock <= 4 && (
            <span className="text-orange-400 text-xs font-medium">
              Only {selectedSize.stock} left
            </span>
          )}
        </div>
        <RadioGroup
          value={size}
          onValueChange={(next) => setSize(next as string)}
          aria-label="Size"
          className="grid grid-cols-5 gap-2"
        >
          {sizes.map((item) => {
            const soldOut = item.stock === 0;
            return (
              <label
                key={item.value}
                className={cn(
                  "border-border text-foreground relative flex h-10 items-center justify-center rounded-lg border text-sm font-medium transition-colors",
                  "has-aria-checked:text-background has-aria-checked:border-foreground",
                  "has-focus-visible:ring-ring/50 has-focus-visible:ring-3",
                  soldOut
                    ? "text-muted-foreground cursor-not-allowed opacity-50"
                    : "hover:bg-muted cursor-pointer has-aria-checked:hover:bg-transparent",
                )}
              >
                <RadioGroupItem
                  value={item.value}
                  disabled={soldOut}
                  aria-label={soldOut ? `${item.label}, sold out` : item.label}
                  className="absolute inset-0 z-10 size-full cursor-pointer rounded-none border-0 opacity-0 after:hidden"
                />
                {size === item.value && (
                  <motion.span
                    layoutId={`${id}-size-pill`}
                    transition={transition}
                    className="bg-foreground absolute -inset-px rounded-lg"
                  />
                )}
                <span className="relative">{item.label}</span>
                {soldOut && (
                  <span
                    aria-hidden
                    className="bg-border absolute inset-x-1 top-1/2 h-px -rotate-12"
                  />
                )}
              </label>
            );
          })}
        </RadioGroup>
      </div>
    </div>
  );
}
