"use client";

import { useState } from "react";
import { CircleCheckIcon, CircleIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const steps = [
  {
    value: "workspace",
    title: "Create your workspace",
    body: "Pick a name and URL for your team. You can change both later from settings.",
    action: "Open settings",
  },
  {
    value: "invite",
    title: "Invite your teammates",
    body: "Send invites by email or share a link. New members join with the Member role.",
    action: "Invite people",
  },
  {
    value: "connect",
    title: "Connect a data source",
    body: "Link Postgres, Stripe, or a CSV file so your first dashboard has real numbers.",
    action: "Add source",
  },
  {
    value: "publish",
    title: "Publish your first dashboard",
    body: "Share a read only link with your team or embed it in your docs.",
    action: "Create dashboard",
  },
];

export default function Accordion08() {
  const [done, setDone] = useState<string[]>(["workspace"]);
  const [open, setOpen] = useState<string[]>(["invite"]);

  const complete = (value: string) => {
    setDone((current) => (current.includes(value) ? current : [...current, value]));
    const next = steps.find((step) => step.value !== value && !done.includes(step.value));
    setOpen(next ? [next.value] : []);
  };

  const percent = Math.round((done.length / steps.length) * 100);

  return (
    <div className="bg-background w-full max-w-lg rounded-xl border border-border">
      <div className="flex flex-col gap-3 border-b border-border p-5">
        <div className="flex items-center justify-between">
          <p className="text-foreground text-base font-semibold">Get started</p>
          <span className="text-muted-foreground text-sm tabular-nums">
            {done.length} of {steps.length} done
          </span>
        </div>
        <Progress value={percent} aria-label="Setup progress" />
      </div>

      <Accordion
        value={open}
        onValueChange={(value) => setOpen(value as string[])}
        className="px-5"
      >
        {steps.map((step) => {
          const isDone = done.includes(step.value);
          return (
            <AccordionItem key={step.value} value={step.value}>
              <AccordionTrigger className="cursor-pointer items-center py-4 hover:no-underline">
                <span className="flex items-center gap-3">
                  {isDone ? (
                    <CircleCheckIcon className="size-5 text-teal-400" aria-label="Done" />
                  ) : (
                    <CircleIcon className="text-muted-foreground/50 size-5" aria-label="To do" />
                  )}
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isDone && "text-muted-foreground line-through",
                    )}
                  >
                    {step.title}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-3 pb-4 pl-8">
                <p className="text-muted-foreground">{step.body}</p>
                <div className="flex gap-2">
                  <Button size="sm" className="cursor-pointer">
                    {step.action}
                  </Button>
                  {!isDone && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => complete(step.value)}
                      className="cursor-pointer"
                    >
                      Mark as done
                    </Button>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
