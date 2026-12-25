"use client";

import { useState } from "react";
import { BellIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const frequencies = [
  { value: "instantly", label: "instantly" },
  { value: "hourly", label: "once an hour" },
  { value: "daily", label: "once a day" },
  { value: "weekly", label: "once a week" },
];

const topics = [
  { value: "everything", label: "all activity" },
  { value: "mentions", label: "mentions only" },
  { value: "assigned", label: "issues assigned to me" },
];

const triggerClassName =
  "text-foreground inline-flex h-7 gap-1 align-middle border-0 border-b border-dashed border-border bg-transparent px-1 font-medium rounded-none hover:bg-muted dark:bg-transparent";

export default function Select14() {
  const [frequency, setFrequency] = useState("daily");
  const [topic, setTopic] = useState("mentions");

  const frequencyLabel = frequencies.find((item) => item.value === frequency)?.label;
  const topicLabel = topics.find((item) => item.value === topic)?.label;

  return (
    <div className="bg-background flex w-full max-w-md items-start gap-3 rounded-xl border border-border p-4">
      <span className="bg-sky-400/15 text-sky-400 flex size-9 shrink-0 items-center justify-center rounded-lg">
        <BellIcon className="size-4" />
      </span>
      <div className="text-muted-foreground text-sm leading-8">
        Email me{" "}
        <Select value={frequency} onValueChange={(next) => next && setFrequency(next)}>
          <SelectTrigger aria-label="Frequency" className={triggerClassName}>
            <SelectValue>{frequencyLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="start" className="w-48">
            {frequencies.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>{" "}
        with a summary of{" "}
        <Select value={topic} onValueChange={(next) => next && setTopic(next)}>
          <SelectTrigger aria-label="Topic" className={triggerClassName}>
            <SelectValue>{topicLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="start" className="w-48">
            {topics.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        .
      </div>
    </div>
  );
}
