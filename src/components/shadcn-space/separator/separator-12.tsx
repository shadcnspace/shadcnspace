import { Fragment } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const feed = [
  { day: "Yesterday", author: "Maya", initials: "MC", tint: "bg-orange-400/15 text-orange-400", text: "Pushed the new onboarding screens for review.", time: "4:12 PM" },
  { day: "Yesterday", author: "Liam", initials: "LP", tint: "bg-blue-500/15 text-blue-500", text: "Looks great. Left two comments on the empty state.", time: "5:40 PM" },
  { day: "Today", author: "Sofia", initials: "SR", tint: "bg-teal-400/15 text-teal-400", text: "API for invites is live on staging.", time: "9:05 AM", unread: true },
  { day: "Today", author: "Maya", initials: "MC", tint: "bg-orange-400/15 text-orange-400", text: "Testing it now, thanks!", time: "9:18 AM" },
];

function DaySeparator({ label, accent = false }: { label: string; accent?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-1" role="separator" aria-label={label}>
      <Separator className={cn("flex-1", accent && "bg-blue-500")} />
      <span
        className={cn(
          "rounded-full border px-2.5 py-0.5 text-xs font-medium",
          accent ? "border-blue-500 text-blue-500" : "border-border text-muted-foreground",
        )}
      >
        {label}
      </span>
      <Separator className={cn("flex-1", accent && "bg-blue-500")} />
    </div>
  );
}

export default function Separator12() {
  return (
    <div className="bg-background flex w-full max-w-md flex-col gap-3 rounded-xl border border-border p-4">
      {feed.map((message, index) => {
        const showDay = index === 0 || feed[index - 1].day !== message.day;
        return (
          <Fragment key={message.time}>
            {showDay && <DaySeparator label={message.day} />}
            {message.unread && <DaySeparator label="New messages" accent />}
            <div className="flex items-start gap-3">
              <Avatar className="size-8">
                <AvatarFallback className={cn("text-xs font-medium", message.tint)}>
                  {message.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-foreground text-sm font-medium">{message.author}</span>
                  <span className="text-muted-foreground text-xs">{message.time}</span>
                </div>
                <p className="text-foreground/90 text-sm">{message.text}</p>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
