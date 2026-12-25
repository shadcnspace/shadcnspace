"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import {
  ColorSwatch,
  ColorTextInput,
  checkerboard,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  isLightColor,
  isSameColor,
  toCss,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";
import { cn } from "@/lib/utils";

const presets = [
  "#ef4444", "#f97316", "#fb923c", "#fcd34d", "#eab308", "#84cc16",
  "#22c55e", "#10b981", "#2dd4bf", "#06b6d4", "#38bdf8", "#3b82f6",
  "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e",
  "#f8fafc", "#cbd5e1", "#94a3b8", "#64748b", "#334155", "#030712",
].map((hex) => hexToHsva(hex) as Hsva);

export default function ColorPicker03() {
  const [color, setColor] = useState<Hsva>(presets[11]);

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-4 rounded-xl border border-border p-4">
      <div
        className="relative h-24 overflow-hidden rounded-lg"
        style={checkerboard}
      >
        <div
          className={cn(
            "absolute inset-0 flex items-end p-3 font-mono text-sm font-medium ring-1 ring-inset ring-black/10 dark:ring-white/15",
            isLightColor(color) ? "text-gray-950" : "text-white",
          )}
          style={{ backgroundColor: toCss(color), borderRadius: "inherit" }}
        >
          {formatColor(color, "hex")}
        </div>
      </div>

      <div
        role="group"
        aria-label="Preset colors"
        className="grid grid-cols-6 gap-2"
      >
        {presets.map((preset) => {
          const hex = formatColor(preset, "hex");
          return (
            <ColorSwatch
              key={hex}
              color={preset}
              selected={isSameColor(preset, color)}
              onSelect={() => setColor(preset)}
              className="size-auto aspect-square w-full"
            />
          );
        })}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="color-picker-03-hex" className="text-xs">
          Custom color
        </Label>
        <div className="flex items-center gap-2">
          <ColorSwatch color={color} size="md" />
          <ColorTextInput
            color={color}
            onChange={setColor}
            format="hex"
            id="color-picker-03-hex"
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
}
