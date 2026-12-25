"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ColorArea,
  ColorField,
  ColorSlider,
  ColorSwatch,
  ColorTextInput,
  EyeDropperButton,
  checkerboard,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  isSameColor,
  toCss,
  type ColorFormat,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

const presets = ["#fb923c", "#fcd34d", "#2dd4bf", "#3b82f6", "#38bdf8", "#030712"].map(
  (hex) => hexToHsva(hex) as Hsva,
);

export default function ColorPicker11() {
  const [color, setColor] = useState<Hsva>(hexToHsva("#3b82f6") as Hsva);
  const [format, setFormat] = useState<ColorFormat>("hex");

  return (
    <div className="flex w-full max-w-xs flex-col gap-1.5">
      <Label htmlFor="color-picker-11-input">Brand color</Label>
      <div className="flex items-center rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30">
        <Popover>
          <PopoverTrigger
            aria-label={`Open color picker, current color ${formatColor(color, "hex")}`}
            className="relative m-1 size-6 shrink-0 cursor-pointer overflow-hidden rounded-md outline-none transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            style={checkerboard}
          >
            <span
              className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/15"
              style={{ backgroundColor: toCss(color), borderRadius: "inherit" }}
            />
          </PopoverTrigger>
          <PopoverContent align="start" className="flex w-72 flex-col gap-3">
            <ColorArea color={color} onChange={setColor} />
            <div className="flex items-center gap-3">
              <EyeDropperButton onPick={setColor} />
              <div className="flex flex-1 flex-col gap-3">
                <ColorSlider channel="hue" color={color} onChange={setColor} />
                <ColorSlider channel="alpha" color={color} onChange={setColor} />
              </div>
            </div>
            <ColorField
              color={color}
              onChange={setColor}
              format={format}
              onFormatChange={setFormat}
            />
            <div className="flex gap-2 border-t border-border pt-3">
              {presets.map((preset) => (
                <ColorSwatch
                  key={formatColor(preset, "hex")}
                  color={preset}
                  size="sm"
                  selected={isSameColor(preset, color)}
                  onSelect={() => setColor(preset)}
                />
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <ColorTextInput
          color={color}
          onChange={setColor}
          format="hex"
          id="color-picker-11-input"
          className="h-8 flex-1 border-0 bg-transparent px-1.5 focus-visible:ring-0 dark:bg-transparent"
        />
        <span className="text-muted-foreground pr-2.5 text-xs tabular-nums">
          {Math.round(color.a * 100)}%
        </span>
      </div>
      <p className="text-muted-foreground text-xs">
        Used for buttons, links, and focus rings.
      </p>
    </div>
  );
}
