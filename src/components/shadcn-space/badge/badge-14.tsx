import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statuses = [
  { label: "Live", dot: "bg-teal-400", text: "text-teal-400", pulse: true },
  { label: "Deploying", dot: "bg-amber-300", text: "text-amber-300", pulse: true },
  { label: "Queued", dot: "bg-sky-400", text: "text-sky-400", pulse: false },
  { label: "Failed", dot: "bg-orange-400", text: "text-orange-400", pulse: false },
  { label: "Paused", dot: "bg-muted-foreground", text: "text-muted-foreground", pulse: false },
];

const deployments = [
  { name: "marketing-site", branch: "main", status: 0, time: "2m ago" },
  { name: "dashboard", branch: "feat/billing", status: 1, time: "now" },
  { name: "mobile-api", branch: "main", status: 2, time: "5m ago" },
  { name: "docs", branch: "fix/search", status: 3, time: "12m ago" },
];

function StatusBadge({ index }: { index: number }) {
  const status = statuses[index];
  return (
    <Badge variant="outline" className="h-6 gap-1.5 rounded-full px-2.5 font-medium">
      <span className="relative flex size-2">
        {status.pulse && (
          <span
            className={cn(
              "absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden",
              status.dot,
            )}
          />
        )}
        <span className={cn("relative inline-flex size-2 rounded-full", status.dot)} />
      </span>
      <span className={status.text}>{status.label}</span>
    </Badge>
  );
}

export default function Badge14() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {statuses.map((status, index) => (
          <StatusBadge key={status.label} index={index} />
        ))}
      </div>

      <ul className="bg-background divide-y divide-border rounded-xl border border-border">
        {deployments.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 flex-col">
              <span className="text-foreground truncate text-sm font-medium">{item.name}</span>
              <span className="text-muted-foreground truncate font-mono text-xs">{item.branch}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground hidden text-xs sm:inline">{item.time}</span>
              <StatusBadge index={item.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
