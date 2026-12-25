"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const metrics = [
  {
    value: "revenue",
    label: "Revenue",
    total: "$48.2k",
    change: "+12.4%",
    bar: "bg-blue-500",
    data: [42, 55, 48, 62, 58, 71, 66, 78, 74, 86, 81, 92],
  },
  {
    value: "visitors",
    label: "Visitors",
    total: "128k",
    change: "+6.1%",
    bar: "bg-teal-400",
    data: [60, 58, 66, 70, 64, 72, 76, 74, 80, 78, 84, 88],
  },
  {
    value: "signups",
    label: "Sign ups",
    total: "3,904",
    change: "+21.8%",
    bar: "bg-orange-400",
    data: [20, 28, 26, 34, 40, 38, 48, 54, 52, 63, 70, 76],
  },
];

const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export default function Tabs22() {
  const [active, setActive] = useState("revenue");

  return (
    <Tabs
      value={active}
      onValueChange={(value) => setActive(value as string)}
      className="bg-background w-full max-w-xl gap-0 overflow-hidden rounded-xl border border-border"
    >
      <TabsList className="grid h-auto! w-full items-stretch grid-cols-3 gap-0 rounded-none border-b border-border bg-transparent p-0">
        {metrics.map((metric) => (
          <TabsTrigger
            key={metric.value}
            value={metric.value}
            className={cn(
              "h-auto self-stretch cursor-pointer flex-col items-start gap-1 rounded-none border-0 border-r border-border px-4 py-3 text-left last:border-r-0 dark:aria-selected:border-border",
              "shadow-none! aria-selected:bg-muted/50 dark:aria-selected:bg-muted/50",
            )}
          >
            <span className="text-muted-foreground flex items-center gap-1.5 text-xs font-normal">
              <span className={cn("size-2 rounded-full", metric.bar)} />
              {metric.label}
            </span>
            <span className="text-foreground text-lg font-semibold tabular-nums">{metric.total}</span>
            <span className="text-xs font-normal text-teal-400 tabular-nums">{metric.change}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {metrics.map((metric) => {
        const max = Math.max(...metric.data);
        return (
          <TabsContent key={metric.value} value={metric.value} className="p-5">
            <div role="img" aria-label={`${metric.label} by month`} className="flex flex-col gap-2">
              {/* Bars scale to their own box, so they can never grow past it */}
              <div className="flex h-36 items-end gap-1.5">
                {metric.data.map((point, index) => (
                  <div
                    key={index}
                    className={cn("flex-1 rounded-sm opacity-80 transition-all hover:opacity-100", metric.bar)}
                    style={{ height: `${(point / max) * 100}%` }}
                  />
                ))}
              </div>
              <div className="flex gap-1.5">
                {months.map((month, index) => (
                  <span key={index} className="text-muted-foreground flex-1 text-center text-xs">
                    {month}
                  </span>
                ))}
              </div>
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
