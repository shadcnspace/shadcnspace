"use client";

import { useState } from "react";
import { LandmarkIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const lengths: Record<string, { country: string; length: number }> = {
  DE: { country: "Germany", length: 22 },
  FR: { country: "France", length: 27 },
  GB: { country: "United Kingdom", length: 22 },
  NL: { country: "Netherlands", length: 18 },
  ES: { country: "Spain", length: 24 },
  IT: { country: "Italy", length: 27 },
};

const clean = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 34);
const group = (value: string) => value.replace(/(.{4})(?=.)/g, "$1 ");

const isValidIban = (iban: string) => {
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  const numeric = rearranged.replace(/[A-Z]/g, (char) => String(char.charCodeAt(0) - 55));
  let remainder = 0;
  for (const digit of numeric) remainder = (remainder * 10 + Number(digit)) % 97;
  return remainder === 1;
};

export default function InputMask06() {
  const [raw, setRaw] = useState("DE89370400440532013000");
  const info = lengths[raw.slice(0, 2)];
  const complete = info ? raw.length === info.length : false;
  const valid = complete && isValidIban(raw);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label htmlFor="input-mask-06">IBAN</Label>
        {info && <span className="text-muted-foreground text-xs">{info.country}</span>}
      </div>
      <div className="relative">
        <LandmarkIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          id="input-mask-06"
          autoComplete="off"
          spellCheck={false}
          placeholder="DE00 0000 0000 0000 0000 00"
          value={group(raw)}
          onChange={(event) => setRaw(clean(event.target.value))}
          aria-invalid={complete && !valid}
          aria-describedby="input-mask-06-hint"
          className="bg-background pl-9 font-mono tracking-wide"
        />
      </div>
      <p
        id="input-mask-06-hint"
        className={cn(
          "text-xs tabular-nums",
          valid ? "text-teal-400" : complete ? "text-destructive" : "text-muted-foreground",
        )}
      >
        {valid
          ? "Valid IBAN"
          : complete
            ? "Checksum failed, check for a typo."
            : info
              ? `${raw.length} of ${info.length} characters`
              : "Start with a country code like DE or FR."}
      </p>
    </div>
  );
}
