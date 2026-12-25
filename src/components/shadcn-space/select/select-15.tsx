"use client";

import { useState } from "react";
import { BrainIcon, GaugeIcon, SparklesIcon, ZapIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Model = {
  value: string;
  name: string;
  detail: string;
  icon: typeof BrainIcon;
  tint: string;
  tag?: string;
};

const groups: { label: string; models: Model[] }[] = [
  {
    label: "Recommended",
    models: [
      {
        value: "atlas-pro",
        name: "Atlas Pro",
        detail: "Best for complex reasoning",
        icon: BrainIcon,
        tint: "bg-blue-500/15 text-blue-500",
        tag: "New",
      },
      {
        value: "atlas-flash",
        name: "Atlas Flash",
        detail: "Fast answers for everyday tasks",
        icon: ZapIcon,
        tint: "bg-amber-300/20 text-amber-300",
        tag: "Fast",
      },
    ],
  },
  {
    label: "Legacy",
    models: [
      {
        value: "atlas-2",
        name: "Atlas 2",
        detail: "Stable for existing workflows",
        icon: GaugeIcon,
        tint: "bg-teal-400/15 text-teal-400",
      },
      {
        value: "atlas-mini",
        name: "Atlas Mini",
        detail: "Lowest cost per request",
        icon: SparklesIcon,
        tint: "bg-sky-400/15 text-sky-400",
      },
    ],
  },
];

const models = groups.flatMap((group) => group.models);

export default function Select15() {
  const [value, setValue] = useState("atlas-pro");
  const active = models.find((model) => model.value === value) ?? models[0];

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="select-15-trigger">Model</Label>
      <Select value={value} onValueChange={(next) => next && setValue(next)}>
        <SelectTrigger id="select-15-trigger" className="h-auto min-h-12 w-full py-2">
          <SelectValue>
            <span className={cn("flex size-7 items-center justify-center rounded-md", active.tint)}>
              <active.icon className="size-4" />
            </span>
            <span className="flex flex-col items-start">
              <span className="text-foreground font-medium">{active.name}</span>
              <span className="text-muted-foreground text-xs">{active.detail}</span>
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} align="start">
          {groups.map((group, index) => (
            <SelectGroup key={group.label}>
              {index > 0 && <SelectSeparator />}
              <SelectLabel>{group.label}</SelectLabel>
              {group.models.map((model) => (
                <SelectItem key={model.value} value={model.value} className="py-1.5">
                  <span className={cn("flex size-7 items-center justify-center rounded-md", model.tint)}>
                    <model.icon className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="flex items-center gap-1.5 font-medium">
                      {model.name}
                      {model.tag && (
                        <Badge variant="outline" className="h-4 px-1 text-xs font-normal">
                          {model.tag}
                        </Badge>
                      )}
                    </span>
                    <span className="text-muted-foreground text-xs">{model.detail}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
