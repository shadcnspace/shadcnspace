import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const metrics = [
  { label: "Revenue", value: "$48,210", change: 12.4 },
  { label: "Active users", value: "8,904", change: 3.1 },
  { label: "Churn rate", value: "2.4%", change: -0.6, inverse: true },
  { label: "Avg. session", value: "4m 12s", change: 0 },
];

function TrendBadge({ change, inverse = false }: { change: number; inverse?: boolean }) {
  const good = inverse ? change < 0 : change > 0;
  const flat = change === 0;
  const Icon = flat ? MinusIcon : change > 0 ? ArrowUpRightIcon : ArrowDownRightIcon;

  return (
    <Badge
      className={cn(
        "h-5 gap-0.5 rounded-md px-1.5 font-medium tabular-nums",
        flat && "bg-muted text-muted-foreground",
        !flat && good && "bg-teal-400/15 text-teal-400",
        !flat && !good && "bg-orange-400/15 text-orange-400",
      )}
    >
      <Icon className="size-3" aria-hidden />
      {flat ? "0%" : `${change > 0 ? "+" : ""}${change}%`}
      <span className="sr-only">{flat ? "no change" : good ? "improved" : "worse"}</span>
    </Badge>
  );
}

export default function Badge15() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-3">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="bg-background flex flex-col gap-2 rounded-xl border border-border p-4"
        >
          <span className="text-muted-foreground text-xs">{metric.label}</span>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-foreground text-xl font-semibold tabular-nums">
              {metric.value}
            </span>
            <TrendBadge change={metric.change} inverse={metric.inverse} />
          </div>
          <span className="text-muted-foreground text-xs">vs last 30 days</span>
        </div>
      ))}
    </div>
  );
}
