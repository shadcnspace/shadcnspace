"use client";

import { useState } from "react";
import { BellIcon, MailIcon, MessageCircleIcon, ShoppingCartIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_COUNT = 99;

const items = [
  { key: "inbox", label: "Inbox", icon: MailIcon, count: 3, tint: "bg-blue-500" },
  { key: "chat", label: "Messages", icon: MessageCircleIcon, count: 128, tint: "bg-orange-400" },
  { key: "cart", label: "Cart", icon: ShoppingCartIcon, count: 2, tint: "bg-teal-400" },
  { key: "alerts", label: "Alerts", icon: BellIcon, count: 0, tint: "bg-sky-400", dot: true },
];

export default function Badge16() {
  const [counts, setCounts] = useState<Record<string, number>>(
    Object.fromEntries(items.map((item) => [item.key, item.count])),
  );

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        {items.map((item) => {
          const count = counts[item.key];
          const label = count > MAX_COUNT ? `${MAX_COUNT}+` : String(count);
          return (
            <Button
              key={item.key}
              variant="outline"
              size="icon-lg"
              onClick={() => setCounts((current) => ({ ...current, [item.key]: 0 }))}
              aria-label={count ? `${item.label}, ${count} unread` : item.label}
              className="relative cursor-pointer overflow-visible"
            >
              <item.icon />
              {item.dot ? (
                <span
                  className={cn(
                    "border-background absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2",
                    item.tint,
                  )}
                />
              ) : (
                count > 0 && (
                  <Badge
                    className={cn(
                      "border-background absolute -top-2 -right-2 h-5 min-w-5 rounded-full border-2 px-1 text-xs text-white tabular-nums",
                      item.tint,
                    )}
                  >
                    {label}
                  </Badge>
                )
              )}
            </Button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() =>
          setCounts(Object.fromEntries(items.map((item) => [item.key, item.count])))
        }
        className="text-muted-foreground hover:text-foreground cursor-pointer text-xs underline-offset-4 hover:underline"
      >
        Reset counts
      </button>
    </div>
  );
}
