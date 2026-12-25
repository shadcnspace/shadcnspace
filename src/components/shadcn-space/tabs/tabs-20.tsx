"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const ranges = {
  "1D": [182, 184, 183, 186, 185, 188, 187, 190, 189, 191],
  "1W": [176, 179, 178, 181, 184, 182, 186, 188, 187, 191],
  "1M": [168, 172, 170, 175, 173, 178, 181, 179, 186, 191],
  "1Y": [194, 188, 179, 172, 168, 171, 176, 182, 185, 191],
} as const;

type Range = keyof typeof ranges;

function AreaChart({ points, up }: { points: readonly number[]; up: boolean }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const line = points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * 100;
      const y = 38 - ((point - min) / (max - min || 1)) * 34;
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className={cn("h-36 w-full", up ? "text-teal-400" : "text-orange-400")}
      aria-hidden
    >
      <path d={`${line} L100,40 L0,40 Z`} className="fill-current opacity-10" />
      <path d={line} fill="none" className="stroke-current" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function Tabs20() {
  const [range, setRange] = useState<Range>("1M");
  const points = ranges[range];
  const first = points[0];
  const last = points[points.length - 1];
  const change = ((last - first) / first) * 100;
  const up = change >= 0;

  return (
    <div className="bg-background flex w-full max-w-lg flex-col gap-4 rounded-xl border border-border p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground text-xs">ACME Corp</span>
          <span className="text-foreground text-2xl font-semibold tabular-nums">${last.toFixed(2)}</span>
          <span className={cn("text-xs font-medium tabular-nums", up ? "text-teal-400" : "text-orange-400")}>
            {up ? "+" : ""}
            {change.toFixed(2)}% past {range}
          </span>
        </div>
        <Tabs value={range} onValueChange={(value) => setRange(value as Range)}>
          <TabsList aria-label="Time range">
            {(Object.keys(ranges) as Range[]).map((key) => (
              <TabsTrigger key={key} value={key} className="cursor-pointer px-2.5 text-xs">
                {key}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <AreaChart points={points} up={up} />
    </div>
  );
}
