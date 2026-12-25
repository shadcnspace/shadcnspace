"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ColorArea,
  ColorField,
  ColorSlider,
  ColorSwatch,
  EyeDropperButton,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  hexToHsva,
  isSameColor,
  type ColorFormat,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

const initialSaved = ["#fb923c", "#fcd34d", "#2dd4bf", "#3b82f6", "#38bdf8"].map(
  (hex) => hexToHsva(hex) as Hsva,
);

export default function ColorPicker01() {
  const [color, setColor] = useState<Hsva>(hexToHsva("#3b82f6") as Hsva);
  const [format, setFormat] = useState<ColorFormat>("hex");
  const [saved, setSaved] = useState<Hsva[]>(initialSaved);

  const alreadySaved = saved.some((item) => isSameColor(item, color));

  const addColor = () => {
    if (alreadySaved) return;
    setSaved((current) => [...current, color].slice(-14));
  };

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-4 rounded-xl border border-border p-4">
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

      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <p className="text-muted-foreground text-xs font-medium">Saved</p>
        <div className="flex flex-wrap gap-2">
          {saved.map((item, index) => (
            <ColorSwatch
              key={index}
              color={item}
              size="sm"
              selected={isSameColor(item, color)}
              onSelect={() => setColor(item)}
            />
          ))}
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={addColor}
            disabled={alreadySaved}
            aria-label="Save current color"
            className="size-6 cursor-pointer rounded-md"
          >
            <PlusIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}
