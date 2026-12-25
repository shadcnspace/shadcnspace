"use client";

import { useState } from "react";
import { CheckIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Vote = "up" | "down" | null;

const reasons = ["Out of date", "Hard to follow", "Missing example", "Other"];

export default function Rating06() {
  const [vote, setVote] = useState<Vote>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const choose = (next: Exclude<Vote, null>) => {
    setVote((current) => (current === next ? null : next));
    setReason(null);
    setSent(false);
  };

  if (sent) {
    return (
      <div className="bg-background flex w-full max-w-sm items-center gap-3 rounded-xl border border-border p-4">
        <span className="bg-teal-400/15 text-teal-400 flex size-8 items-center justify-center rounded-full">
          <CheckIcon className="size-4" />
        </span>
        <div className="flex flex-1 flex-col">
          <p className="text-foreground text-sm font-medium">Thanks for the feedback</p>
          <p className="text-muted-foreground text-xs">It helps us improve these docs.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => {
            setVote(null);
            setReason(null);
            setSent(false);
          }}
          className="cursor-pointer"
        >
          Undo
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-4 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-foreground text-sm font-medium">Was this page helpful?</p>
        <div className="flex gap-1.5">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Yes"
            aria-pressed={vote === "up"}
            onClick={() => {
              choose("up");
              setSent(true);
            }}
            className="aria-pressed:border-teal-400 aria-pressed:text-teal-400 cursor-pointer"
          >
            <ThumbsUpIcon />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="No"
            aria-pressed={vote === "down"}
            onClick={() => choose("down")}
            className="aria-pressed:border-orange-400 aria-pressed:text-orange-400 cursor-pointer"
          >
            <ThumbsDownIcon />
          </Button>
        </div>
      </div>

      {vote === "down" && (
        <div className="flex flex-col gap-3">
          <div role="group" aria-label="What went wrong" className="flex flex-wrap gap-1.5">
            {reasons.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={reason === item}
                onClick={() => setReason(item)}
                className={cn(
                  "border-border text-muted-foreground hover:text-foreground h-7 cursor-pointer rounded-full border px-3 text-xs transition-colors",
                  "aria-pressed:border-foreground aria-pressed:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <Textarea
            aria-label="Tell us more"
            placeholder="Tell us more (optional)"
            className="min-h-16 resize-none"
          />
          <Button size="sm" disabled={!reason} onClick={() => setSent(true)} className="self-end cursor-pointer">
            Send feedback
          </Button>
        </div>
      )}
    </div>
  );
}
