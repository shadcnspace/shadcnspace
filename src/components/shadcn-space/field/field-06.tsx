"use client";

import { useState } from "react";
import { CheckIcon, EyeIcon, EyeOffIcon, XIcon } from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

const rules = [
  { label: "At least 8 characters", test: (value: string) => value.length >= 8 },
  { label: "One uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "One number", test: (value: string) => /\d/.test(value) },
  { label: "One symbol", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
];

const levels = [
  { label: "Too weak", bar: "bg-orange-400", text: "text-orange-400" },
  { label: "Weak", bar: "bg-orange-400", text: "text-orange-400" },
  { label: "Fair", bar: "bg-amber-300", text: "text-amber-300" },
  { label: "Good", bar: "bg-sky-400", text: "text-sky-400" },
  { label: "Strong", bar: "bg-teal-400", text: "text-teal-400" },
];

export default function Field06() {
  const [password, setPassword] = useState("Space2026");
  const [visible, setVisible] = useState(false);

  const passed = rules.filter((rule) => rule.test(password)).length;
  const level = levels[password ? passed : 0];

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="field-06-password">New password</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="field-06-password"
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-describedby="field-06-strength"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="cursor-pointer"
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>

      <div id="field-06-strength" className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="grid flex-1 grid-cols-4 gap-1">
            {rules.map((rule, index) => (
              <span
                key={rule.label}
                className={cn(
                  "h-1 rounded-full transition-colors",
                  index < passed ? level.bar : "bg-muted",
                )}
              />
            ))}
          </div>
          <span className={cn("w-14 text-right text-xs font-medium", level.text)}>
            {password ? level.label : ""}
          </span>
        </div>

        <ul className="grid gap-1.5">
          {rules.map((rule) => {
            const ok = rule.test(password);
            return (
              <li
                key={rule.label}
                className={cn(
                  "flex items-center gap-2 text-xs",
                  ok ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {ok ? (
                  <CheckIcon className="size-3.5 text-teal-400" aria-hidden />
                ) : (
                  <XIcon className="size-3.5" aria-hidden />
                )}
                {rule.label}
                <span className="sr-only">{ok ? "met" : "not met"}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </Field>
  );
}
