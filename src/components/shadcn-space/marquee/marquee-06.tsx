import type { CSSProperties } from "react";
import {
  BoxIcon,
  CloudIcon,
  CreditCardIcon,
  DatabaseIcon,
  PenToolIcon,
  GitBranchIcon,
  MailIcon,
  MessageSquareIcon,
  ShieldCheckIcon,
  TriangleIcon,
  WebhookIcon,
  ZapIcon,
  type LucideIcon,
} from "lucide-react";
import { Marquee } from "@/components/shadcn-space/animations/marquee";
import { cn } from "@/lib/utils";

type Integration = { name: string; category: string; icon: LucideIcon; tint: string };

const rowOne: Integration[] = [
  { name: "Postgres", category: "Database", icon: DatabaseIcon, tint: "bg-blue-500/10 text-blue-500" },
  { name: "Stripe", category: "Payments", icon: CreditCardIcon, tint: "bg-sky-400/10 text-sky-400" },
  { name: "GitHub", category: "Source control", icon: GitBranchIcon, tint: "bg-muted text-foreground" },
  { name: "Resend", category: "Email", icon: MailIcon, tint: "bg-orange-400/10 text-orange-400" },
  { name: "Vercel", category: "Hosting", icon: TriangleIcon, tint: "bg-muted text-foreground" },
  { name: "Slack", category: "Messaging", icon: MessageSquareIcon, tint: "bg-teal-400/10 text-teal-400" },
];

const rowTwo: Integration[] = [
  { name: "Figma", category: "Design", icon: PenToolIcon, tint: "bg-orange-400/10 text-orange-400" },
  { name: "Zapier", category: "Automation", icon: ZapIcon, tint: "bg-amber-300/15 text-amber-300" },
  { name: "S3", category: "Storage", icon: CloudIcon, tint: "bg-sky-400/10 text-sky-400" },
  { name: "Webhooks", category: "Events", icon: WebhookIcon, tint: "bg-blue-500/10 text-blue-500" },
  { name: "Auth0", category: "Identity", icon: ShieldCheckIcon, tint: "bg-teal-400/10 text-teal-400" },
  { name: "Docker", category: "Containers", icon: BoxIcon, tint: "bg-blue-500/10 text-blue-500" },
];

function IntegrationTile({ item }: { item: Integration }) {
  return (
    <div className="bg-background flex w-52 items-center gap-3 rounded-xl border border-border p-3">
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", item.tint)}>
        <item.icon className="size-5" />
      </span>
      <span className="flex flex-col">
        <span className="text-foreground text-sm font-medium">{item.name}</span>
        <span className="text-muted-foreground text-xs">{item.category}</span>
      </span>
    </div>
  );
}

export default function Marquee06() {
  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-foreground text-xl font-semibold">Works with your stack</p>
        <p className="text-muted-foreground text-sm">Connect 40+ tools in a couple of clicks.</p>
      </div>
      <div className="relative flex w-full flex-col overflow-hidden">
        <Marquee pauseOnHover style={{ "--duration": "36s" } as CSSProperties}>
          {rowOne.map((item) => (
            <IntegrationTile key={item.name} item={item} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover style={{ "--duration": "36s" } as CSSProperties}>
          {rowTwo.map((item) => (
            <IntegrationTile key={item.name} item={item} />
          ))}
        </Marquee>
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-linear-to-r" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-linear-to-l" />
      </div>
    </div>
  );
}
