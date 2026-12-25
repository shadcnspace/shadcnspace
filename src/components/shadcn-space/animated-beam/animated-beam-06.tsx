import { FlaskConicalIcon, GitCommitHorizontalIcon, HammerIcon, RocketIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import "@/components/shadcn-space/animated-beam/animated-beam-06.css";

// Paths are drawn in a 400 x 120 viewBox with stages at x 50, 150, 250, 350
const stages = [
  { label: "Commit", detail: "a1f3c9e", icon: GitCommitHorizontalIcon, position: "left-1/8", tint: "bg-sky-400/15 text-sky-400", active: "border-sky-400" },
  { label: "Build", detail: "38s", icon: HammerIcon, position: "left-3/8", tint: "bg-amber-300/20 text-amber-300", active: "border-amber-300" },
  { label: "Test", detail: "214 passed", icon: FlaskConicalIcon, position: "left-5/8", tint: "bg-blue-500/15 text-blue-500", active: "border-blue-500" },
  { label: "Deploy", detail: "Production", icon: RocketIcon, position: "left-7/8", tint: "bg-teal-400/15 text-teal-400", active: "border-teal-400" },
];

const segments = [
  { path: "M63 50 H137", beamClass: "stroke-amber-300" },
  { path: "M163 50 H237", beamClass: "stroke-blue-500" },
  { path: "M263 50 H337", beamClass: "stroke-teal-400" },
];

const AnimatedBeamPipeline = () => {
  return (
    <div className="relative mx-auto aspect-10/3 w-full max-w-2xl">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 120"
        fill="none"
        className="absolute inset-0 size-full"
      >
        {segments.map((segment, index) => (
          <g key={segment.path}>
            <path
              d={segment.path}
              pathLength={100}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className="stroke-border"
            />
            <path
              d={segment.path}
              pathLength={100}
              strokeWidth={2}
              strokeLinecap="round"
              className={cn(
                "animated-beam-06-pulse",
                `animated-beam-06-segment-${index + 1}`,
                segment.beamClass,
              )}
            />
          </g>
        ))}
      </svg>

      <ol aria-label="Deploy pipeline">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          return (
            <li
              key={stage.label}
              className={cn(
                "absolute top-5/12 -translate-x-1/2 -translate-y-1/2",
                stage.position,
              )}
            >
              <span className="relative flex size-11 items-center justify-center rounded-xl border border-border bg-background">
                <span
                  aria-hidden="true"
                  className={cn(
                    "animated-beam-06-stage absolute -inset-px rounded-xl border-2",
                    stage.active,
                    `animated-beam-06-stage-${index + 1}`,
                  )}
                />
                <span className={cn("flex size-8 items-center justify-center rounded-lg", stage.tint)}>
                  <Icon aria-hidden="true" className="size-4" />
                </span>
              </span>
              {/* Labels hang below so the tile center stays on the line */}
              <span className="absolute top-full left-1/2 mt-2 flex -translate-x-1/2 flex-col items-center">
                <span className="text-xs font-medium whitespace-nowrap text-foreground">
                  {stage.label}
                </span>
                <span className="text-xs whitespace-nowrap text-muted-foreground">
                  {stage.detail}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default AnimatedBeamPipeline;
