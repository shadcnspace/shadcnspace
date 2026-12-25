"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

const MIN = 5;
const MAX = 500;
const STEP = 5;
const presets = [10, 25, 50, 100];

export default function InputGroup05() {
  const [amount, setAmount] = useState(25);

  const set = (value: number) =>
    setAmount(Math.min(MAX, Math.max(MIN, Number.isFinite(value) ? value : MIN)));

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-3 rounded-xl border border-border p-5">
      <Label htmlFor="input-group-05-amount">Monthly budget</Label>
      <InputGroup className="h-11">
        <InputGroupAddon>
          <InputGroupButton
            size="icon-sm"
            variant="outline"
            onClick={() => set(amount - STEP)}
            disabled={amount <= MIN}
            aria-label="Decrease by 5"
            className="cursor-pointer"
          >
            <MinusIcon />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupText className="text-foreground pl-2 text-base">$</InputGroupText>
        <InputGroupInput
          id="input-group-05-amount"
          inputMode="numeric"
          value={amount}
          onChange={(event) => set(Number(event.target.value.replace(/\D/g, "")))}
          className="px-1 text-base font-semibold tabular-nums"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
          <InputGroupButton
            size="icon-sm"
            variant="outline"
            onClick={() => set(amount + STEP)}
            disabled={amount >= MAX}
            aria-label="Increase by 5"
            className="cursor-pointer"
          >
            <PlusIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <div className="grid grid-cols-4 gap-2">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => set(preset)}
            aria-pressed={amount === preset}
            className="border-border text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:border-blue-500 aria-pressed:text-blue-500 h-8 cursor-pointer rounded-md border text-xs font-medium tabular-nums transition-colors"
          >
            ${preset}
          </button>
        ))}
      </div>
      <p className="text-muted-foreground text-xs">
        Between ${MIN} and ${MAX}. We pause spend when you reach it.
      </p>
    </div>
  );
}
