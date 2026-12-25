"use client";

import { useState } from "react";
import { StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const criteria = [
  { key: "quality", label: "Product quality" },
  { key: "delivery", label: "Delivery speed" },
  { key: "support", label: "Customer support" },
  { key: "value", label: "Value for money" },
] as const;

type Key = (typeof criteria)[number]["key"];

const words = ["", "Poor", "Fair", "Good", "Great", "Excellent"];

function StarRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-foreground text-sm">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-muted-foreground w-16 text-right text-xs">{words[shown]}</span>
        <div
          role="radiogroup"
          aria-label={label}
          className="flex"
          onMouseLeave={() => setHover(0)}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHover(star)}
              className="cursor-pointer rounded-sm p-0.5 focus-visible:ring-ring/50 focus-visible:ring-3 focus-visible:outline-none"
            >
              <StarIcon
                className={cn(
                  "size-5 transition-colors",
                  star <= shown ? "fill-amber-300 text-amber-300" : "text-muted-foreground/40",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Rating07() {
  const [scores, setScores] = useState<Record<Key, number>>({
    quality: 5,
    delivery: 4,
    support: 0,
    value: 0,
  });

  const rated = Object.values(scores).filter(Boolean);
  const average = rated.length ? rated.reduce((a, b) => a + b, 0) / rated.length : 0;

  return (
    <div className="bg-background flex w-full max-w-md flex-col gap-5 rounded-xl border border-border p-6">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-foreground text-base font-semibold">Rate your order</p>
          <p className="text-muted-foreground text-sm">Order #4821, delivered 9 Nov</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-foreground text-2xl font-semibold tabular-nums">
            {average ? average.toFixed(1) : "0.0"}
          </span>
          <span className="text-muted-foreground text-xs">overall</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {criteria.map((item) => (
          <StarRow
            key={item.key}
            label={item.label}
            value={scores[item.key]}
            onChange={(value) => setScores((current) => ({ ...current, [item.key]: value }))}
          />
        ))}
      </div>

      <Button disabled={rated.length < criteria.length} className="cursor-pointer">
        Submit review
      </Button>
    </div>
  );
}
