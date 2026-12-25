"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const currencies = [
  { value: "USD", symbol: "$", name: "US Dollar" },
  { value: "EUR", symbol: "€", name: "Euro" },
  { value: "GBP", symbol: "£", name: "British Pound" },
  { value: "INR", symbol: "₹", name: "Indian Rupee" },
  { value: "JPY", symbol: "¥", name: "Japanese Yen" },
];

export default function Select13() {
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState("1,250.00");
  const active = currencies.find((item) => item.value === currency) ?? currencies[0];

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="select-13-amount">Invoice amount</Label>
      <div className="flex">
        <Select value={currency} onValueChange={(next) => next && setCurrency(next)}>
          <SelectTrigger
            aria-label="Currency"
            className="w-24 rounded-r-none border-r-0 focus-visible:z-10"
          >
            <SelectValue>
              <span className="bg-muted text-foreground flex size-5 items-center justify-center rounded text-xs font-medium">
                {active.symbol}
              </span>
              {active.value}
            </SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="start" className="w-60">
            {currencies.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                <span className="bg-muted text-foreground flex size-5 items-center justify-center rounded text-xs font-medium">
                  {item.symbol}
                </span>
                <span className="font-medium">{item.value}</span>
                <span className="text-muted-foreground">{item.name}</span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          id="select-13-amount"
          inputMode="decimal"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className="rounded-l-none tabular-nums"
        />
      </div>
      <p className="text-muted-foreground text-xs">
        Your client is charged in {active.name}.
      </p>
    </div>
  );
}
