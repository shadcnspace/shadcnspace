import { DatabaseIcon, LaptopIcon, SmartphoneIcon, TabletIcon, WatchIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import "@/components/shadcn-space/animated-beam/animated-beam-05.css";

// Paths are drawn in a 400 x 300 viewBox: source at (60, 150), devices at x 340
const targets = [
  { label: "Laptop", icon: LaptopIcon, y: 30, position: "top-1/10", tint: "text-blue-500", beamClass: "stroke-blue-500" },
  { label: "Phone", icon: SmartphoneIcon, y: 90, position: "top-3/10", tint: "text-teal-400", beamClass: "stroke-teal-400" },
  { label: "Tablet", icon: TabletIcon, y: 210, position: "top-7/10", tint: "text-amber-300", beamClass: "stroke-amber-300" },
  { label: "Watch", icon: WatchIcon, y: 270, position: "top-9/10", tint: "text-orange-400", beamClass: "stroke-orange-400" },
].map((target) => ({
  ...target,
  // Straight out of the source, then an S-curve towards each device
  path: `M60 150 H130 C200 150 200 ${target.y} 270 ${target.y} H340`,
}));

const AnimatedBeamFanOut = () => {
  return (
    <div className="relative mx-auto aspect-4/3 w-full max-w-lg">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        fill="none"
        className="absolute inset-0 size-full"
      >
        {targets.map((target) => (
          <g key={target.label}>
            <path
              d={target.path}
              pathLength={100}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className="stroke-border"
            />
            <path
              d={target.path}
              pathLength={100}
              strokeWidth={2}
              strokeLinecap="round"
              className={cn("animated-beam-05-pulse", target.beamClass)}
            />
          </g>
        ))}
      </svg>

      {/* Source */}
      <div className="absolute top-1/2 left-3/20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-background">
          <DatabaseIcon aria-hidden="true" className="size-7 text-sky-400" />
        </div>
        <span className="text-xs font-medium whitespace-nowrap text-muted-foreground">
          Cloud sync
        </span>
      </div>

      {/* Devices */}
      {targets.map((target) => {
        const Icon = target.icon;
        return (
          <div
            key={target.label}
            className={cn(
              "absolute left-17/20 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-border bg-background",
              target.position,
            )}
          >
            <span
              aria-hidden="true"
              className="animated-beam-05-target-ring absolute inset-0 rounded-xl border border-foreground/20"
            />
            <Icon aria-hidden="true" className={cn("size-5", target.tint)} />
            <span className="sr-only">{target.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default AnimatedBeamFanOut;
