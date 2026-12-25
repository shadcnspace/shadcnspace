"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const periods = [
  { value: "monthly", label: "Monthly", price: 24 },
  { value: "yearly", label: "Yearly", price: 19, save: "Save 20%" },
];

export default function RadioGroup10() {
  const id = useId();
  const reduce = useReducedMotion();
  const [value, setValue] = useState("yearly");
  const active = periods.find((period) => period.value === value) ?? periods[0];

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-5 rounded-xl border border-border p-5">
      <div className="flex flex-col gap-1">
        <p className="text-foreground text-sm font-medium">Billing period</p>
        <p className="text-muted-foreground text-xs">
          Switch any time from your workspace settings.
        </p>
      </div>

      <RadioGroup
        value={value}
        onValueChange={(next) => setValue(next as string)}
        aria-label="Billing period"
        className="bg-muted grid grid-cols-2 gap-1 rounded-lg p-1"
      >
        {periods.map((period) => (
          <label
            key={period.value}
            className={cn(
              "text-muted-foreground relative flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors",
              "hover:text-foreground has-aria-checked:text-foreground",
              "has-focus-visible:ring-ring/50 has-focus-visible:ring-3",
            )}
          >
            <RadioGroupItem value={period.value} className="absolute inset-0 z-10 size-full cursor-pointer rounded-none border-0 opacity-0 after:hidden" />
            {value === period.value && (
              <motion.span
                layoutId={`${id}-period-pill`}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 34 }}
                className="bg-background absolute inset-0 rounded-md"
              />
            )}
            <span className="relative flex items-center gap-2">
              {period.label}
              {period.save && (
                <Badge className="bg-teal-400/15 text-teal-400 h-5 px-1.5 text-xs">
                  {period.save}
                </Badge>
              )}
            </span>
          </label>
        ))}
      </RadioGroup>

      <div className="flex items-end gap-1">
        <span className="text-foreground text-3xl font-semibold tabular-nums">
          ${active.price}
        </span>
        <span className="text-muted-foreground pb-1 text-sm">
          per seat / month
        </span>
      </div>
      <p className="text-muted-foreground text-xs">
        {value === "yearly"
          ? `Billed $${active.price * 12} per seat once a year.`
          : "Billed every month. Cancel whenever you like."}
      </p>
    </div>
  );
}
