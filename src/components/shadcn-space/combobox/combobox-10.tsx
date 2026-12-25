"use client";

import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const countries = [
  { code: "US", name: "United States", dial: "+1", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧" },
  { code: "IN", name: "India", dial: "+91", flag: "🇮🇳" },
  { code: "DE", name: "Germany", dial: "+49", flag: "🇩🇪" },
  { code: "FR", name: "France", dial: "+33", flag: "🇫🇷" },
  { code: "JP", name: "Japan", dial: "+81", flag: "🇯🇵" },
  { code: "AU", name: "Australia", dial: "+61", flag: "🇦🇺" },
  { code: "BR", name: "Brazil", dial: "+55", flag: "🇧🇷" },
  { code: "CA", name: "Canada", dial: "+1", flag: "🇨🇦" },
  { code: "AE", name: "United Arab Emirates", dial: "+971", flag: "🇦🇪" },
];

export default function Combobox10() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("US");
  const [phone, setPhone] = useState("");
  const country = countries.find((item) => item.code === code) ?? countries[0];

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="combobox-10-phone">Phone number</Label>
      <div className="flex">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                aria-label={`Country code, ${country.name}`}
                className="cursor-pointer gap-1.5 rounded-r-none border-r-0 px-2.5 focus-visible:z-10"
              />
            }
          >
            <span aria-hidden>{country.flag}</span>
            <span className="tabular-nums">{country.dial}</span>
            <ChevronDownIcon className="text-muted-foreground size-3.5" />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72 p-0">
            <Command>
              <CommandInput placeholder="Search country" />
              <CommandList>
                <CommandEmpty>No country found.</CommandEmpty>
                <CommandGroup>
                  {countries.map((item) => (
                    <CommandItem
                      key={item.code}
                      value={`${item.name} ${item.dial}`}
                      data-checked={item.code === code}
                      onSelect={() => {
                        setCode(item.code);
                        setOpen(false);
                      }}
                    >
                      <span aria-hidden>{item.flag}</span>
                      <span className="flex-1 truncate">{item.name}</span>
                      <span className="text-muted-foreground tabular-nums">
                        {item.dial}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        <Input
          id="combobox-10-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="555 012 3456"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/[^\d\s()-]/g, ""))}
          className="rounded-l-none"
        />
      </div>
      <p className="text-muted-foreground text-xs">
        We text a code to {country.dial} {phone || "your number"}.
      </p>
    </div>
  );
}
