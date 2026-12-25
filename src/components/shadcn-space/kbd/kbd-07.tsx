"use client";

import { useEffect, useState } from "react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

const modifiers = [
  { key: "Meta", label: "⌘", name: "Command" },
  { key: "Control", label: "⌃", name: "Control" },
  { key: "Alt", label: "⌥", name: "Option" },
  { key: "Shift", label: "⇧", name: "Shift" },
];

const pretty = (key: string) => {
  const map: Record<string, string> = {
    " ": "Space",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Enter: "↵",
    Backspace: "⌫",
    Escape: "Esc",
    Tab: "Tab",
  };
  return map[key] ?? (key.length === 1 ? key.toUpperCase() : key);
};

export default function Kbd07() {
  const [held, setHeld] = useState<string[]>([]);
  const [last, setLast] = useState<string | null>(null);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (modifiers.some((item) => item.key === event.key)) {
        setHeld((current) => (current.includes(event.key) ? current : [...current, event.key]));
      } else {
        setLast(event.key);
      }
    };
    const up = (event: KeyboardEvent) => {
      setHeld((current) => current.filter((key) => key !== event.key));
    };
    const reset = () => setHeld([]);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", reset);
    };
  }, []);

  const combo = [
    ...modifiers.filter((item) => held.includes(item.key)).map((item) => item.label),
    ...(last ? [pretty(last)] : []),
  ];

  return (
    <div className="bg-background flex w-full max-w-sm flex-col items-center gap-5 rounded-xl border border-border p-6">
      <p className="text-muted-foreground text-sm">Press any key combination</p>

      <div className="flex gap-2">
        {modifiers.map((item) => {
          const active = held.includes(item.key);
          return (
            <Kbd
              key={item.key}
              aria-label={item.name}
              className={cn(
                "h-10 min-w-12 rounded-lg border border-border text-base transition-all",
                active && "border-blue-500 bg-blue-500 text-white translate-y-0.5",
              )}
            >
              {item.label}
            </Kbd>
          );
        })}
      </div>

      <div
        className="bg-muted/50 flex h-16 w-full items-center justify-center gap-2 rounded-lg"
        aria-live="polite"
      >
        {combo.length > 0 ? (
          combo.map((key, index) => (
            <span key={key + index} className="flex items-center gap-2">
              {index > 0 && <span className="text-muted-foreground">+</span>}
              <Kbd className="bg-background h-8 min-w-8 rounded-md border border-border px-2 text-sm">
                {key}
              </Kbd>
            </span>
          ))
        ) : (
          <span className="text-muted-foreground text-xs">Waiting for input</span>
        )}
      </div>

      <button
        type="button"
        onClick={() => setLast(null)}
        className="text-muted-foreground hover:text-foreground cursor-pointer text-xs underline-offset-4 hover:underline"
      >
        Clear
      </button>
    </div>
  );
}
