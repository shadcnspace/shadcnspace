"use client";

import { useState } from "react";
import { ColorSwatch } from "@/components/shadcn-space/color-picker/color-primitives";
import { hexToHsva, type Hsva } from "@/components/shadcn-space/color-picker/lib/color-utils";
import {
  CHROMATIC_FAMILIES,
  SHADES,
  TAILWIND_PALETTE,
  capitalize,
  type Shade,
} from "@/components/shadcn-space/color-picker/lib/tailwind-palette";

const toHsva = (hex: string) => hexToHsva(hex) as Hsva;

export default function ColorPicker04() {
  const [family, setFamily] = useState("blue");
  const [shade, setShade] = useState<Shade>("500");

  const hex = TAILWIND_PALETTE[family][shade];

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-4 rounded-xl border border-border p-4">
      <div className="flex items-center gap-3">
        <ColorSwatch color={toHsva(hex)} size="lg" />
        <div className="flex flex-col">
          <p className="text-foreground text-sm font-medium">
            {capitalize(family)} {shade}
          </p>
          <p className="text-muted-foreground font-mono text-xs uppercase">
            {hex}
          </p>
        </div>
        <code className="bg-muted text-muted-foreground ml-auto rounded-md px-2 py-1 text-xs">
          bg-{family}-{shade}
        </code>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-xs font-medium">Brand color</p>
        <div
          role="group"
          aria-label="Brand color"
          className="grid grid-cols-9 gap-2"
        >
          {CHROMATIC_FAMILIES.map((name) => (
            <ColorSwatch
              key={name}
              color={toHsva(TAILWIND_PALETTE[name][shade])}
              label={capitalize(name)}
              selected={name === family}
              onSelect={() => setFamily(name)}
              className="size-auto aspect-square w-full"
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-muted-foreground text-xs font-medium">Shade</p>
        <div
          role="group"
          aria-label="Shade"
          className="flex overflow-hidden rounded-lg border border-border"
        >
          {SHADES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setShade(value)}
              aria-label={`${capitalize(family)} ${value}`}
              aria-pressed={value === shade}
              className="relative h-10 flex-1 cursor-pointer outline-none transition-transform hover:scale-y-110 focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:z-10 aria-pressed:scale-y-125 motion-reduce:transition-none"
              style={{ backgroundColor: TAILWIND_PALETTE[family][value] }}
            />
          ))}
        </div>
        <div className="text-muted-foreground flex text-xs tabular-nums">
          {SHADES.map((value) => (
            <span key={value} className="flex-1 text-center">
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
