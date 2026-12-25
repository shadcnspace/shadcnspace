"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RocketIcon, TruckIcon, ZapIcon } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const options = [
  {
    value: "standard",
    label: "Standard",
    eta: "4 to 6 business days",
    price: "Free",
    icon: TruckIcon,
    tint: "bg-teal-400/15 text-teal-400",
  },
  {
    value: "express",
    label: "Express",
    eta: "2 to 3 business days",
    price: "$9.00",
    icon: ZapIcon,
    tint: "bg-amber-300/20 text-amber-300",
  },
  {
    value: "overnight",
    label: "Overnight",
    eta: "Next business day",
    price: "$24.00",
    icon: RocketIcon,
    tint: "bg-blue-500/15 text-blue-500",
  },
];

export default function RadioGroup09() {
  const id = useId();
  const reduce = useReducedMotion();
  const [value, setValue] = useState("express");

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-foreground text-sm font-medium">Delivery method</p>
      <RadioGroup
        value={value}
        onValueChange={(next) => setValue(next as string)}
        aria-label="Delivery method"
        className="grid gap-3 sm:grid-cols-3"
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "border-border bg-background relative flex cursor-pointer flex-col gap-4 rounded-xl border p-4 transition-colors",
              "hover:bg-muted/40",
            )}
          >
            {/* Selected outline glides from card to card */}
            {value === option.value && (
              <motion.span
                layoutId={`${id}-delivery-highlight`}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                className="pointer-events-none absolute -inset-px z-10 rounded-xl border-2 border-blue-500 bg-blue-500/5"
              />
            )}
            <div className="flex items-start justify-between">
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-lg",
                  option.tint,
                )}
              >
                <option.icon className="size-4" />
              </span>
              <RadioGroupItem value={option.value} aria-label={option.label} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-foreground text-sm font-medium">
                {option.label}
              </span>
              <span className="text-muted-foreground text-xs">{option.eta}</span>
            </div>
            <span className="text-foreground text-sm font-semibold tabular-nums">
              {option.price}
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}
