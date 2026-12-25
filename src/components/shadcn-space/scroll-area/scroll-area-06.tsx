"use client";

import { useState, type UIEvent } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const sections = [
  {
    title: "1. Using the service",
    body: "You may use the service only as allowed by law and by these terms. Do not misuse the service, interfere with it, or try to access it in ways other than the interface we provide.",
  },
  {
    title: "2. Your account",
    body: "You are responsible for the activity on your account and for keeping your password safe. Tell us right away if you notice unauthorized use.",
  },
  {
    title: "3. Your content",
    body: "You keep ownership of what you upload. You give us permission to host and display it only so we can run the service for you.",
  },
  {
    title: "4. Payments",
    body: "Paid plans renew automatically until you cancel. Refunds follow the policy shown on the pricing page at the time you paid.",
  },
  {
    title: "5. Ending the agreement",
    body: "You can stop using the service at any time. We may suspend accounts that break these terms after giving notice where we reasonably can.",
  },
  {
    title: "6. Changes",
    body: "We may update these terms. If a change is material, we will tell you at least 30 days before it takes effect.",
  },
];

export default function ScrollArea06() {
  const [progress, setProgress] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const reachedEnd = progress >= 98;

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const max = target.scrollHeight - target.clientHeight;
    if (max <= 0) return;
    setProgress((current) => Math.max(current, Math.round((target.scrollTop / max) * 100)));
  };

  return (
    <div className="bg-background flex w-full max-w-md flex-col overflow-hidden rounded-xl border border-border">
      <div className="flex flex-col gap-1 border-b border-border p-5">
        <p className="text-foreground text-base font-semibold">Terms of service</p>
        <p className="text-muted-foreground text-sm">Read to the end to continue.</p>
      </div>

      <div className="bg-muted h-0.5">
        <div className="h-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
      </div>

      <ScrollArea className="h-56" onScrollCapture={handleScroll}>
        <div className="flex flex-col gap-4 p-5">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-1">
              <h3 className="text-foreground text-sm font-medium">{section.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </ScrollArea>

      <div className="flex items-center justify-between gap-3 border-t border-border p-4">
        <span className="text-muted-foreground text-xs tabular-nums" aria-live="polite">
          {accepted ? "Accepted, thank you" : reachedEnd ? "You can accept now" : `${progress}% read`}
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="cursor-pointer">
            Decline
          </Button>
          <Button
            size="sm"
            disabled={!reachedEnd || accepted}
            onClick={() => setAccepted(true)}
            className="cursor-pointer"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
