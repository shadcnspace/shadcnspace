"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const formatDate = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join(" / ");
};

const check = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 8) return { state: "incomplete" as const };
  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));
  const date = new Date(year, month - 1, day);
  const real =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  if (!real) return { state: "invalid" as const, message: "That date does not exist." };
  const today = new Date();
  if (date > today) return { state: "invalid" as const, message: "Date of birth cannot be in the future." };
  let age = today.getFullYear() - year;
  if (today < new Date(today.getFullYear(), month - 1, day)) age -= 1;
  if (age < 18) return { state: "invalid" as const, message: "You need to be 18 or older." };
  return { state: "valid" as const, message: `${age} years old` };
};

export default function InputMask05() {
  const [value, setValue] = useState("");
  const result = check(value);
  const invalid = result.state === "invalid";

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="input-mask-05">Date of birth</Label>
      <div className="relative">
        <CalendarIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          id="input-mask-05"
          inputMode="numeric"
          autoComplete="bday"
          placeholder="DD / MM / YYYY"
          value={value}
          onChange={(event) => setValue(formatDate(event.target.value))}
          aria-invalid={invalid}
          aria-describedby="input-mask-05-hint"
          className="bg-background pl-9 tabular-nums"
        />
      </div>
      <p
        id="input-mask-05-hint"
        className={cn(
          "text-xs",
          invalid ? "text-destructive" : result.state === "valid" ? "text-teal-400" : "text-muted-foreground",
        )}
      >
        {result.state === "incomplete" ? "Day, month, then year." : result.message}
      </p>
    </div>
  );
}
