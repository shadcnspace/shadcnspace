"use client";

import { useState } from "react";
import { ChevronsUpDownIcon, XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const tags = [
  { value: "design", label: "Design", dot: "bg-orange-400" },
  { value: "research", label: "Research", dot: "bg-amber-300" },
  { value: "backend", label: "Backend", dot: "bg-teal-400" },
  { value: "frontend", label: "Frontend", dot: "bg-blue-500" },
  { value: "marketing", label: "Marketing", dot: "bg-sky-400" },
  { value: "docs", label: "Docs", dot: "bg-muted-foreground" },
];

const MAX_TAGS = 4;

export default function Combobox09() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<string[]>(["design", "frontend"]);

  const toggle = (value: string) => {
    setValues((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : current.length < MAX_TAGS
          ? [...current, value]
          : current,
    );
  };

  const selected = tags.filter((tag) => values.includes(tag.value));

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-foreground text-sm font-medium">Project tags</p>
        <span className="text-muted-foreground text-xs tabular-nums">
          {values.length} of {MAX_TAGS}
        </span>
      </div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              aria-label="Project tags"
              className="w-full cursor-pointer justify-between font-normal"
            />
          }
        >
          <span className={cn(values.length === 0 && "text-muted-foreground")}>
            {values.length === 0
              ? "Add tags"
              : `${values.length} tag${values.length > 1 ? "s" : ""} selected`}
          </span>
          <ChevronsUpDownIcon className="text-muted-foreground size-4" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-72 p-0">
          <Command>
            <CommandInput placeholder="Search tags" />
            <CommandList>
              <CommandEmpty>No tag found.</CommandEmpty>
              <CommandGroup>
                {tags.map((tag) => {
                  const checked = values.includes(tag.value);
                  const blocked = !checked && values.length >= MAX_TAGS;
                  return (
                    <CommandItem
                      key={tag.value}
                      value={tag.label}
                      disabled={blocked}
                      data-checked={checked}
                      onSelect={() => toggle(tag.value)}
                    >
                      <span className={cn("size-2 rounded-full", tag.dot)} />
                      {tag.label}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selected.map((tag) => (
            <Badge key={tag.value} variant="outline" className="h-6 gap-1.5 pr-1">
              <span className={cn("size-1.5 rounded-full", tag.dot)} />
              {tag.label}
              <button
                type="button"
                onClick={() => toggle(tag.value)}
                aria-label={`Remove ${tag.label}`}
                className="text-muted-foreground hover:bg-muted hover:text-foreground flex size-4 cursor-pointer items-center justify-center rounded-sm"
              >
                <XIcon className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
