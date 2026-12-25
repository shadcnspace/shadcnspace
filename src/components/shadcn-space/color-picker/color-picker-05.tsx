"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ColorSwatch } from "@/components/shadcn-space/color-picker/color-primitives";
import { hexToHsva, type Hsva } from "@/components/shadcn-space/color-picker/lib/color-utils";
import {
  GRAY_FAMILIES,
  SHADES,
  TAILWIND_PALETTE,
  capitalize,
  type Shade,
} from "@/components/shadcn-space/color-picker/lib/tailwind-palette";

export default function ColorPicker05() {
  const [family, setFamily] = useState<string[]>(["zinc"]);
  const [shade, setShade] = useState<Shade>("900");

  const palette = TAILWIND_PALETTE[family[0]];

  return (
    <div className="bg-background flex w-full max-w-md flex-col gap-4 rounded-xl border border-border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-foreground text-sm font-medium">Gray scale</p>
        <ToggleGroup
          aria-label="Gray family"
          variant="outline"
          size="sm"
          value={family}
          onValueChange={(value) => {
            if (value && value.length > 0) setFamily(value);
          }}
        >
          {GRAY_FAMILIES.map((name) => (
            <ToggleGroupItem
              key={name}
              value={name}
              className="cursor-pointer px-2 text-xs"
            >
              {capitalize(name)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div role="group" aria-label="Gray shades" className="grid grid-cols-11 gap-1.5">
        {SHADES.map((value) => (
          <div key={value} className="flex flex-col items-center gap-1.5">
            <ColorSwatch
              color={hexToHsva(palette[value]) as Hsva}
              label={`${capitalize(family[0])} ${value}`}
              selected={value === shade}
              onSelect={() => setShade(value)}
              className="size-auto aspect-square w-full"
            />
            <span className="text-muted-foreground text-xs tabular-nums">
              {value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-xs">
        <code className="text-foreground">
          {family[0]}-{shade}
        </code>
        <span className="text-muted-foreground font-mono uppercase">
          {palette[shade]}
        </span>
      </div>
    </div>
  );
}
