"use client";

import { useState } from "react";
import { ArchiveIcon, InboxIcon, SendIcon, StarIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { cn } from "@/lib/utils";

const folders = [
  { label: "Inbox", icon: InboxIcon, count: 4 },
  { label: "Starred", icon: StarIcon, count: 0 },
  { label: "Sent", icon: SendIcon, count: 0 },
  { label: "Archive", icon: ArchiveIcon, count: 0 },
];

const mails = [
  { id: 1, from: "Maya Chen", initials: "MC", tint: "bg-orange-400/15 text-orange-400", subject: "Design review moved to Thursday", preview: "Hey team, quick heads up that we are moving the review so everyone can join.", time: "9:24" },
  { id: 2, from: "Stripe", initials: "S", tint: "bg-blue-500/15 text-blue-500", subject: "Your November payout is on the way", preview: "A payout of $2,480.00 is scheduled to arrive in your bank account tomorrow.", time: "8:02" },
  { id: 3, from: "Liam Patel", initials: "LP", tint: "bg-teal-400/15 text-teal-400", subject: "Re: Invite flow edge cases", preview: "I tested the expired link case and it now shows the right message.", time: "Yesterday" },
];

export default function Resizable07() {
  const [folder, setFolder] = useState("Inbox");
  const [selected, setSelected] = useState(1);
  const mail = mails.find((item) => item.id === selected) ?? mails[0];

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="bg-background min-h-80 w-full max-w-3xl rounded-xl border border-border"
    >
      <ResizablePanel defaultSize="22%" minSize="16%" maxSize="30%">
        <nav aria-label="Mail folders" className="flex flex-col gap-0.5 p-2">
          {folders.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setFolder(item.label)}
              aria-current={folder === item.label ? "page" : undefined}
              className={cn(
                "text-muted-foreground hover:bg-muted hover:text-foreground flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-sm transition-colors",
                folder === item.label && "bg-muted text-foreground",
              )}
            >
              <item.icon className="size-4 shrink-0" />
              <span className="flex-1 truncate text-left">{item.label}</span>
              {item.count > 0 && <span className="text-xs tabular-nums">{item.count}</span>}
            </button>
          ))}
        </nav>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="36%" minSize="25%">
        <ul className="flex flex-col divide-y divide-border">
          {mails.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setSelected(item.id)}
                aria-pressed={selected === item.id}
                className={cn(
                  "hover:bg-muted/50 flex w-full cursor-pointer flex-col gap-0.5 px-3 py-2.5 text-left transition-colors",
                  "aria-pressed:bg-muted",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-foreground truncate text-sm font-medium">{item.from}</span>
                  <span className="text-muted-foreground shrink-0 text-xs">{item.time}</span>
                </span>
                <span className="text-foreground truncate text-xs">{item.subject}</span>
                <span className="text-muted-foreground line-clamp-1 text-xs">{item.preview}</span>
              </button>
            </li>
          ))}
        </ul>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="42%" minSize="30%">
        <article className="flex h-full flex-col gap-4 p-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarFallback className={cn("text-xs font-medium", mail.tint)}>{mail.initials}</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="text-foreground truncate text-sm font-medium">{mail.from}</span>
              <span className="text-muted-foreground text-xs">to me, {mail.time}</span>
            </div>
          </div>
          <h3 className="text-foreground text-base font-semibold">{mail.subject}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{mail.preview}</p>
        </article>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
