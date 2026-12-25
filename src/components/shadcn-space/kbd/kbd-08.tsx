"use client";

import { useState } from "react";
import { CopyIcon, FilePlusIcon, SearchIcon, SettingsIcon, TrashIcon } from "lucide-react";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

type Os = "mac" | "windows";

const symbols: Record<Os, Record<string, string>> = {
  mac: { mod: "⌘", shift: "⇧", alt: "⌥", del: "⌫" },
  windows: { mod: "Ctrl", shift: "Shift", alt: "Alt", del: "Del" },
};

const actions = [
  { label: "New file", icon: FilePlusIcon, keys: ["mod", "N"] },
  { label: "Search files", icon: SearchIcon, keys: ["mod", "P"] },
  { label: "Duplicate", icon: CopyIcon, keys: ["mod", "shift", "D"] },
  { label: "Preferences", icon: SettingsIcon, keys: ["mod", "alt", ","] },
  { label: "Delete", icon: TrashIcon, keys: ["mod", "del"] },
];

export default function Kbd08() {
  const [os, setOs] = useState<Os>("mac");

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div
        role="radiogroup"
        aria-label="Keyboard layout"
        className="bg-muted grid grid-cols-2 gap-1 self-end rounded-md p-0.5"
      >
        {(["mac", "windows"] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={os === value}
            onClick={() => setOs(value)}
            className="text-muted-foreground aria-checked:bg-background aria-checked:text-foreground hover:text-foreground cursor-pointer rounded px-2.5 py-1 text-xs font-medium transition-colors"
          >
            {value === "mac" ? "macOS" : "Windows"}
          </button>
        ))}
      </div>

      <ul role="menu" aria-label="File actions" className="bg-background rounded-xl border border-border p-1">
        {actions.map((action) => (
          <li
            key={action.label}
            role="menuitem"
            tabIndex={0}
            className={cn(
              "hover:bg-muted focus-visible:bg-muted flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm outline-none",
              action.label === "Delete" ? "text-orange-400" : "text-foreground",
            )}
          >
            <action.icon className="text-muted-foreground size-4" />
            <span className="flex-1">{action.label}</span>
            <KbdGroup>
              {action.keys.map((key) => (
                <Kbd key={key}>{symbols[os][key] ?? key}</Kbd>
              ))}
            </KbdGroup>
          </li>
        ))}
      </ul>
    </div>
  );
}
