"use client";

import { useState } from "react";
import { ArrowUpDownIcon, CheckIcon, XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ColorArea,
  ColorSlider,
  ColorTextInput,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  contrastRatio,
  formatColor,
  hexToHsva,
  toCss,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

const levels = [
  { label: "AA normal text", min: 4.5 },
  { label: "AA large text", min: 3 },
  { label: "AAA normal text", min: 7 },
  { label: "AAA large text", min: 4.5 },
];

function ColorRow({
  label,
  color,
  onChange,
}: {
  label: string;
  color: Hsva;
  onChange: (color: Hsva) => void;
}) {
  return (
    <div className="flex items-end gap-2">
      <Popover>
        <PopoverTrigger
          aria-label={`Edit ${label.toLowerCase()} color`}
          className="size-8 shrink-0 cursor-pointer rounded-lg ring-1 ring-inset ring-black/10 outline-none transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none dark:ring-white/15"
          style={{ backgroundColor: toCss({ ...color, a: 1 }) }}
        />
        <PopoverContent align="start" className="flex w-64 flex-col gap-3">
          <ColorArea color={color} onChange={onChange} className="h-32" />
          <ColorSlider channel="hue" color={color} onChange={onChange} />
        </PopoverContent>
      </Popover>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-muted-foreground text-xs">{label}</span>
        <ColorTextInput
          color={color}
          onChange={(next) => onChange({ ...next, a: 1 })}
          format="hex"
          ariaLabel={`${label} hex value`}
          className="h-8"
        />
      </div>
    </div>
  );
}

export default function ColorPicker13() {
  const [foreground, setForeground] = useState<Hsva>(hexToHsva("#ffffff") as Hsva);
  const [background, setBackground] = useState<Hsva>(hexToHsva("#3b82f6") as Hsva);

  const ratio = contrastRatio(foreground, background);

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-4 rounded-xl border border-border p-4">
      <div
        className="flex flex-col gap-1 rounded-lg p-4 ring-1 ring-inset ring-black/10 dark:ring-white/15"
        style={{
          backgroundColor: formatColor(background, "hex"),
          color: formatColor(foreground, "hex"),
        }}
      >
        <p className="text-lg font-semibold">Ship faster with tokens</p>
        <p className="text-sm">The quick brown fox jumps over the lazy dog.</p>
      </div>

      <div className="flex items-end gap-2">
        <div className="flex flex-1 flex-col gap-3">
          <ColorRow label="Text" color={foreground} onChange={setForeground} />
          <ColorRow label="Background" color={background} onChange={setBackground} />
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => {
            setForeground(background);
            setBackground(foreground);
          }}
          aria-label="Swap text and background colors"
          className="cursor-pointer"
        >
          <ArrowUpDownIcon />
        </Button>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="text-muted-foreground text-sm">Contrast ratio</span>
        <span className="text-foreground text-2xl font-semibold tabular-nums" aria-live="polite">
          {ratio.toFixed(2)}:1
        </span>
      </div>

      <ul className="grid grid-cols-2 gap-2">
        {levels.map((level) => {
          const pass = ratio >= level.min;
          return (
            <li
              key={level.label}
              className="flex items-center justify-between rounded-lg border border-border px-2.5 py-1.5"
            >
              <span className="text-muted-foreground text-xs">{level.label}</span>
              <Badge variant={pass ? "secondary" : "outline"} className="gap-1">
                {pass ? (
                  <CheckIcon className="text-teal-400" />
                ) : (
                  <XIcon className="text-orange-400" />
                )}
                {pass ? "Pass" : "Fail"}
              </Badge>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
