"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const panels = [
  { title: "Brand Identity", tag: "Branding", year: "2026", image: "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-1.webp" },
  { title: "Product Launch", tag: "Campaign", year: "2026", image: "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-2.webp" },
  { title: "Mobile Banking", tag: "Product", year: "2025", image: "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-3.webp" },
  { title: "Studio Website", tag: "Web", year: "2025", image: "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-4.webp" },
  { title: "Packaging Line", tag: "Print", year: "2024", image: "https://images.shadcnspace.com/assets/portfolio/portfolio-5-img-5.webp" },
];

export default function Card28() {
  const [active, setActive] = useState(1);

  return (
    <div className="flex h-96 w-full max-w-3xl gap-2" role="list" aria-label="Featured work">
      {panels.map((panel, index) => {
        const open = index === active;
        return (
          <a
            key={panel.title}
            href="#"
            role="listitem"
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            aria-current={open ? "true" : undefined}
            className={cn(
              "group relative min-w-0 overflow-hidden rounded-2xl border border-border outline-none",
              "focus-visible:ring-ring/50 transition-all duration-500 ease-out focus-visible:ring-3 motion-reduce:transition-none",
              open ? "flex-5" : "flex-1",
            )}
          >
            <img
              src={panel.image}
              alt=""
              loading="lazy"
              className={cn(
                "absolute inset-0 size-full object-cover transition-transform duration-700 motion-reduce:transition-none",
                open ? "scale-100" : "scale-110",
              )}
            />
            <span
              className={cn(
                "absolute inset-0 transition-colors duration-500",
                open ? "bg-linear-to-t from-gray-950/80 to-transparent" : "bg-gray-950/40",
              )}
            />

            {/* Collapsed label */}
            <span
              className={cn(
                "absolute bottom-4 left-1/2 -translate-x-1/2 text-sm font-medium whitespace-nowrap text-white transition-opacity duration-300",
                open ? "opacity-0" : "rotate-180 opacity-100",
              )}
              style={{ writingMode: "vertical-rl" }}
            >
              {panel.title}
            </span>

            {/* Expanded content */}
            <div
              className={cn(
                "absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white transition-all duration-500",
                open ? "translate-y-0 opacity-100 delay-150" : "translate-y-4 opacity-0",
              )}
            >
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-medium tracking-wide text-white/70 uppercase">
                  {panel.tag}, {panel.year}
                </span>
                <span className="truncate text-xl font-semibold">{panel.title}</span>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-gray-950 transition-transform group-hover:rotate-45">
                <ArrowUpRightIcon className="size-4" />
              </span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
