"use client";

import { useState } from "react";
import {
  ColorSlider,
  ColorSwatch,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

export default function ColorPicker09() {
  const [color, setColor] = useState<Hsva>({
    ...(hexToHsva("#fb923c") as Hsva),
    a: 0.6,
  });

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-foreground text-sm font-medium">Transparency</p>
        <span className="text-muted-foreground text-xs tabular-nums" aria-live="polite">
          {Math.round(color.a * 100)}%
        </span>
      </div>

      <div className="flex items-center gap-3">
        <ColorSlider
          channel="alpha"
          color={color}
          onChange={setColor}
          className="h-4"
        />
        <ColorSwatch color={color} size="md" />
      </div>

      <p className="text-muted-foreground font-mono text-xs">
        {formatColor(color, "css")}
      </p>
    </div>
  );
}
