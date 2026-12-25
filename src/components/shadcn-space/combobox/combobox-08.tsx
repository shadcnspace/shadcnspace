"use client";

import { useState } from "react";
import { ChevronsUpDownIcon, UserRoundXIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const people = [
  { value: "maya", name: "Maya Chen", role: "Design lead", initials: "MC", tint: "bg-orange-400/15 text-orange-400" },
  { value: "liam", name: "Liam Patel", role: "Frontend", initials: "LP", tint: "bg-blue-500/15 text-blue-500" },
  { value: "sofia", name: "Sofia Reyes", role: "Backend", initials: "SR", tint: "bg-teal-400/15 text-teal-400" },
  { value: "noah", name: "Noah Kim", role: "QA", initials: "NK", tint: "bg-sky-400/15 text-sky-400" },
  { value: "ava", name: "Ava Moore", role: "Product", initials: "AM", tint: "bg-amber-300/20 text-amber-300" },
];

export default function Combobox08() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("sofia");
  const selected = people.find((person) => person.value === value);

  const choose = (next: string) => {
    setValue(next);
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <p className="text-foreground text-sm font-medium">Assignee</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              aria-label="Assignee"
              className="h-10 w-full cursor-pointer justify-between px-2 font-normal"
            />
          }
        >
          {selected ? (
            <span className="flex items-center gap-2">
              <Avatar className="size-6">
                <AvatarFallback className={cn("text-xs font-medium", selected.tint)}>
                  {selected.initials}
                </AvatarFallback>
              </Avatar>
              <span className="text-foreground">{selected.name}</span>
            </span>
          ) : (
            <span className="text-muted-foreground flex items-center gap-2 px-1">
              <UserRoundXIcon className="size-4" />
              Unassigned
            </span>
          )}
          <ChevronsUpDownIcon className="text-muted-foreground size-4" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-72 p-0">
          <Command>
            <CommandInput placeholder="Search teammates" />
            <CommandList>
              <CommandEmpty>No teammate found.</CommandEmpty>
              <CommandGroup heading="Team">
                {people.map((person) => (
                  <CommandItem
                    key={person.value}
                    value={person.name}
                    data-checked={person.value === value}
                    onSelect={() => choose(person.value)}
                  >
                    <Avatar className="size-6">
                      <AvatarFallback className={cn("text-xs font-medium", person.tint)}>
                        {person.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="flex flex-col">
                      <span>{person.name}</span>
                      <span className="text-muted-foreground text-xs">{person.role}</span>
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup>
                <CommandItem
                  value="unassigned"
                  data-checked={value === ""}
                  onSelect={() => choose("")}
                >
                  <UserRoundXIcon className="text-muted-foreground" />
                  Unassigned
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
