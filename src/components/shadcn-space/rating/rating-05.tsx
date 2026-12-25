import { StarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const breakdown = [
  { stars: 5, count: 812 },
  { stars: 4, count: 264 },
  { stars: 3, count: 71 },
  { stars: 2, count: 22 },
  { stars: 1, count: 18 },
];

const total = breakdown.reduce((sum, row) => sum + row.count, 0);
const average =
  breakdown.reduce((sum, row) => sum + row.stars * row.count, 0) / total;

export default function Rating05() {
  return (
    <div className="bg-background flex w-full max-w-md flex-col gap-6 rounded-xl border border-border p-6 sm:flex-row sm:items-center">
      <div className="flex flex-col items-center gap-1 sm:w-32 sm:shrink-0">
        <span className="text-foreground text-4xl font-semibold tabular-nums">
          {average.toFixed(1)}
        </span>
        <div className="flex gap-0.5" role="img" aria-label={`${average.toFixed(1)} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, index) => {
            const fill = Math.min(1, Math.max(0, average - index));
            return (
              <span key={index} className="relative size-4">
                <StarIcon className="text-muted-foreground/30 absolute inset-0 size-4 fill-current" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                  <StarIcon className="size-4 fill-amber-300 text-amber-300" />
                </span>
              </span>
            );
          })}
        </div>
        <span className="text-muted-foreground text-xs tabular-nums">
          {total.toLocaleString()} reviews
        </span>
      </div>

      <ul className="flex flex-1 flex-col gap-2">
        {breakdown.map((row) => {
          const percent = Math.round((row.count / total) * 100);
          return (
            <li key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="text-muted-foreground flex w-6 items-center gap-0.5 tabular-nums">
                {row.stars}
                <StarIcon className="size-3 fill-current" aria-hidden />
              </span>
              <div
                className="bg-muted h-2 flex-1 overflow-hidden rounded-full"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${row.stars} star reviews`}
              >
                <div
                  className={cn("h-full rounded-full", row.stars >= 4 ? "bg-amber-300" : "bg-muted-foreground/40")}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-muted-foreground w-8 text-right tabular-nums">{percent}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
