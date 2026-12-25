"use client";

import { useState } from "react";
import {
  ColorField,
  ColorSlider,
  ColorSwatch,
  EyeDropperButton,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  hexToHsva,
  type ColorFormat,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

export default function ColorPicker02() {
  const [color, setColor] = useState<Hsva>(hexToHsva("#2dd4bf") as Hsva);
  const [format, setFormat] = useState<ColorFormat>("hex");

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-3 rounded-xl border border-border p-3">
      <div className="flex items-center gap-3">
        <ColorSwatch color={color} size="lg" />
        <div className="flex flex-1 flex-col gap-3">
          <ColorSlider channel="hue" color={color} onChange={setColor} />
          <ColorSlider channel="alpha" color={color} onChange={setColor} />
        </div>
        <EyeDropperButton onPick={setColor} />
      </div>

      <ColorField
        color={color}
        onChange={setColor}
        format={format}
        onFormatChange={setFormat}
      />
    </div>
  );
}
