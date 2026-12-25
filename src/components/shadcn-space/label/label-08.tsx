"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const LIMIT = 60;

export default function Label08() {
  const [title, setTitle] = useState("Shipping the new onboarding flow");
  const remaining = LIMIT - title.length;

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label htmlFor="label-08-title">Page title</Label>
        <span
          id="label-08-count"
          className={cn(
            "text-xs tabular-nums",
            remaining <= 10 ? "text-orange-400" : "text-muted-foreground",
          )}
        >
          {remaining} left
        </span>
      </div>
      <Input
        id="label-08-title"
        value={title}
        maxLength={LIMIT}
        onChange={(event) => setTitle(event.target.value)}
        aria-describedby="label-08-count"
      />
      <div className="bg-muted h-1 overflow-hidden rounded-full">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            remaining <= 10 ? "bg-orange-400" : "bg-blue-500",
          )}
          style={{ width: `${(title.length / LIMIT) * 100}%` }}
        />
      </div>
    </div>
  );
}
