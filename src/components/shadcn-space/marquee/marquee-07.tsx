import type { CSSProperties } from "react";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import { Marquee } from "@/components/shadcn-space/animations/marquee";

const updates = [
  "Color picker is here with OKLCH support",
  "30% off yearly plans until Friday",
  "New dashboard templates for SaaS teams",
  "Figma kit updated for Tailwind CSS v4",
  "Live office hours every Thursday",
];

export default function Marquee07() {
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div className="bg-foreground text-background flex items-center overflow-hidden rounded-lg">
        <span className="bg-blue-500 z-10 flex shrink-0 items-center gap-1.5 self-stretch px-3 text-xs font-semibold text-white">
          <SparklesIcon className="size-3.5" />
          What&apos;s new
        </span>
        <Marquee
          pauseOnHover
          className="py-1.5"
          style={{ "--duration": "28s", "--gap": "2rem" } as CSSProperties}
        >
          {updates.map((update) => (
            <a
              key={update}
              href="#"
              className="flex items-center gap-2 text-sm whitespace-nowrap underline-offset-4 hover:underline"
            >
              <span className="size-1 rounded-full bg-amber-300" aria-hidden />
              {update}
              <ArrowRightIcon className="size-3.5 opacity-60" />
            </a>
          ))}
        </Marquee>
      </div>
      <p className="text-muted-foreground text-center text-xs">Hover the bar to pause it.</p>
    </div>
  );
}
