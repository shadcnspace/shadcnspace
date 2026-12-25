"use client";

import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ColorSlider,
  ColorSwatch,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";
import {
  SHADES,
  TAILWIND_PALETTE,
  capitalize,
} from "@/components/shadcn-space/color-picker/lib/tailwind-palette";

const families = Object.keys(TAILWIND_PALETTE);

export default function ColorPicker10() {
  const [selected, setSelected] = useState("blue-500");
  const [color, setColor] = useState<Hsva>(hexToHsva(TAILWIND_PALETTE.blue["500"]) as Hsva);

  const choose = (family: string, shade: (typeof SHADES)[number]) => {
    setSelected(`${family}-${shade}`);
    setColor({ ...(hexToHsva(TAILWIND_PALETTE[family][shade]) as Hsva), a: color.a });
  };

  const opacity = Math.round(color.a * 100);

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-4 rounded-xl border border-border p-4">
      <div className="flex items-center gap-3">
        <ColorSwatch color={color} size="lg" />
        <div className="flex min-w-0 flex-col">
          <code className="text-foreground truncate text-sm font-medium">
            {opacity < 100 ? `${selected}/${opacity}` : selected}
          </code>
          <span className="text-muted-foreground font-mono text-xs">
            {formatColor(color, "css")}
          </span>
        </div>
      </div>

      <ScrollArea className="h-56 pr-3">
        <div role="group" aria-label="Tailwind palette" className="flex flex-col gap-1">
          {families.map((family) => (
            <div key={family} className="flex items-center gap-2">
              <span className="text-muted-foreground w-14 shrink-0 text-xs">
                {capitalize(family)}
              </span>
              <div className="grid flex-1 grid-cols-11 gap-1">
                {SHADES.map((shade) => (
                  <ColorSwatch
                    key={shade}
                    color={hexToHsva(TAILWIND_PALETTE[family][shade]) as Hsva}
                    label={`${capitalize(family)} ${shade}`}
                    selected={selected === `${family}-${shade}`}
                    onSelect={() => choose(family, shade)}
                    className="size-auto aspect-square w-full rounded-sm"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-foreground font-medium">Opacity</span>
          <span className="text-muted-foreground tabular-nums">{opacity}%</span>
        </div>
        <ColorSlider channel="alpha" color={color} onChange={setColor} />
      </div>
    </div>
  );
}
