import { MonitorSmartphoneIcon, ServerIcon } from "lucide-react";
import "@/components/shadcn-space/animated-beam/animated-beam-07.css";

// Paths are drawn in a 400 x 200 viewBox: client at (70, 100), server at (330, 100)
const REQUEST_PATH = "M92 88 C150 30 250 30 308 88";
const RESPONSE_PATH = "M308 112 C250 170 150 170 92 112";

const AnimatedBeamRequestResponse = () => {
  return (
    <div className="relative mx-auto aspect-2/1 w-full max-w-lg">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 200"
        fill="none"
        className="absolute inset-0 size-full"
      >
        {[REQUEST_PATH, RESPONSE_PATH].map((path) => (
          <path
            key={path}
            d={path}
            pathLength={100}
            strokeWidth={1.5}
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
            className="stroke-border"
          />
        ))}
        <path
          d={REQUEST_PATH}
          pathLength={100}
          strokeWidth={2}
          strokeLinecap="round"
          className="animated-beam-07-pulse animated-beam-07-request stroke-blue-500"
        />
        <path
          d={RESPONSE_PATH}
          pathLength={100}
          strokeWidth={2}
          strokeLinecap="round"
          className="animated-beam-07-pulse animated-beam-07-response stroke-teal-400"
        />
      </svg>

      {/* Request label */}
      <span className="animated-beam-07-label animated-beam-07-label-request absolute top-1/10 left-1/2 -translate-x-1/2 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-xs whitespace-nowrap text-blue-500">
        GET /api/user
      </span>

      {/* Response label */}
      <span className="animated-beam-07-label animated-beam-07-label-response absolute bottom-1/10 left-1/2 -translate-x-1/2 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-xs whitespace-nowrap text-teal-400">
        200 OK in 48ms
      </span>

      {/* Client */}
      <div className="absolute top-1/2 left-7/40 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-background">
          <MonitorSmartphoneIcon aria-hidden="true" className="size-6 text-foreground" />
        </div>
        <span className="text-xs font-medium text-muted-foreground">Client</span>
      </div>

      {/* Server */}
      <div className="absolute top-1/2 left-33/40 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-background">
          <ServerIcon aria-hidden="true" className="size-6 text-foreground" />
        </div>
        <span className="text-xs font-medium text-muted-foreground">Server</span>
      </div>
    </div>
  );
};

export default AnimatedBeamRequestResponse;
