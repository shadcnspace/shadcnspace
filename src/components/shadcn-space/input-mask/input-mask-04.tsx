"use client";

import { useState } from "react";
import { PhoneIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

export default function InputMask04() {
  const [value, setValue] = useState("");
  const digits = value.replace(/\D/g, "").length;

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="input-mask-04">Phone number</Label>
      <div className="relative">
        <PhoneIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <span className="text-muted-foreground absolute top-1/2 left-9 -translate-y-1/2 text-sm">+1</span>
        <Input
          id="input-mask-04"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(555) 000-0000"
          value={value}
          onChange={(event) => setValue(formatPhone(event.target.value))}
          className="bg-background pl-15 tabular-nums"
          aria-describedby="input-mask-04-hint"
        />
      </div>
      <p id="input-mask-04-hint" className="text-muted-foreground text-xs tabular-nums">
        {digits === 10 ? "Looks good." : `${10 - digits} digits to go`}
      </p>
    </div>
  );
}
