"use client";

import { useState } from "react";
import {
  ColorSlider,
  ColorSwatch,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

export default function ColorPicker08() {
  const [color, setColor] = useState<Hsva>({ h: 217, s: 76, v: 96, a: 1 });

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-foreground text-sm font-medium">
          Hue
        </p>
        <span className="text-muted-foreground text-xs tabular-nums" aria-live="polite">
          {Math.round(color.h)}°
        </span>
      </div>

      <div className="flex items-center gap-3">
        <ColorSlider
          channel="hue"
          color={color}
          onChange={setColor}
          className="h-4"
        />
        <ColorSwatch color={color} size="md" />
      </div>

      <p className="text-muted-foreground font-mono text-xs uppercase">
        {formatColor(color, "hex")}
      </p>
    </div>
  );
}
