import { Fragment } from "react";
import { Separator } from "@/components/ui/separator";

const stats = [
  { label: "Downloads", value: "48.2k" },
  { label: "Stars", value: "3,912" },
  { label: "Contributors", value: "128" },
  { label: "Releases", value: "64" },
];

export default function Separator10() {
  return (
    <div className="bg-background flex w-full max-w-xl items-center justify-between rounded-xl border border-border px-6 py-5">
      {stats.map((stat, index) => (
        <Fragment key={stat.label}>
          {index > 0 && <Separator orientation="vertical" className="h-10" />}
          <div className="flex flex-col items-center gap-0.5 px-2 text-center">
            <span className="text-foreground text-xl font-semibold tabular-nums sm:text-2xl">
              {stat.value}
            </span>
            <span className="text-muted-foreground text-xs">{stat.label}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
