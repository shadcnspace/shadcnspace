import type { CSSProperties } from "react";
import { Marquee } from "@/components/shadcn-space/animations/marquee";
import { cn } from "@/lib/utils";

const rows = [
  {
    duration: "30s",
    reverse: false,
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Base UI", "Motion"],
  },
  {
    duration: "38s",
    reverse: true,
    tags: ["Accessibility", "Dark mode", "Design tokens", "OKLCH", "Responsive", "Server components"],
  },
  {
    duration: "26s",
    reverse: false,
    tags: ["shadcn CLI", "Registry", "Copy and paste", "Figma kit", "Open source", "MIT license"],
  },
];

const dots = ["bg-orange-400", "bg-amber-300", "bg-teal-400", "bg-blue-500", "bg-sky-400"];

export default function Marquee08() {
  return (
    <div className="relative flex w-full max-w-3xl flex-col gap-1 overflow-hidden py-2">
      {rows.map((row, rowIndex) => (
        <Marquee
          key={row.duration}
          reverse={row.reverse}
          pauseOnHover
          style={{ "--duration": row.duration, "--gap": "0.75rem" } as CSSProperties}
        >
          {row.tags.map((tag, index) => (
            <span
              key={tag}
              className="bg-background text-foreground flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm whitespace-nowrap"
            >
              <span
                aria-hidden
                className={cn("size-1.5 rounded-full", dots[(index + rowIndex) % dots.length])}
              />
              {tag}
            </span>
          ))}
        </Marquee>
      ))}
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-linear-to-r" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-linear-to-l" />
    </div>
  );
}
