"use client";

import { useState } from "react";
import { ArrowLeftRightIcon, CheckIcon, CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  ColorArea,
  ColorSlider,
  ColorTextInput,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  toCss,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";
import { cn } from "@/lib/utils";

type Stop = { color: Hsva; position: number };

export default function ColorPicker12() {
  const [stops, setStops] = useState<Stop[]>([
    { color: hexToHsva("#fb923c") as Hsva, position: 0 },
    { color: hexToHsva("#3b82f6") as Hsva, position: 100 },
  ]);
  const [active, setActive] = useState(0);
  const [angle, setAngle] = useState(135);
  const [copied, setCopied] = useState(false);

  const gradient = `linear-gradient(${angle}deg, ${stops
    .map((stop) => `${formatColor(stop.color, "css")} ${stop.position}%`)
    .join(", ")})`;

  const updateActive = (color: Hsva) =>
    setStops((current) =>
      current.map((stop, index) => (index === active ? { ...stop, color } : stop)),
    );

  const swapStops = () =>
    setStops(([first, second]) => [
      { ...second, position: first.position },
      { ...first, position: second.position },
    ]);

  const copyCss = async () => {
    await navigator.clipboard.writeText(`background: ${gradient};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-4 rounded-xl border border-border p-4">
      <div className="h-24 rounded-lg" style={{ backgroundImage: gradient }} />

      <div className="flex items-center gap-2">
        {stops.map((stop, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={cn(
              "flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-border px-2 py-1.5 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
              active === index && "border-foreground",
            )}
          >
            <span
              className="size-4 shrink-0 rounded-sm ring-1 ring-inset ring-black/10 dark:ring-white/15"
              style={{ backgroundColor: toCss(stop.color) }}
            />
            <span className="font-mono text-xs uppercase">
              {formatColor(stop.color, "hex")}
            </span>
          </button>
        ))}
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={swapStops}
          aria-label="Swap colors"
          className="cursor-pointer"
        >
          <ArrowLeftRightIcon />
        </Button>
      </div>

      <ColorArea color={stops[active].color} onChange={updateActive} className="h-32" />
      <ColorSlider channel="hue" color={stops[active].color} onChange={updateActive} />
      <ColorTextInput
        color={stops[active].color}
        onChange={updateActive}
        format="hex"
        ariaLabel={`Stop ${active + 1} hex value`}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-foreground font-medium">Angle</span>
          <span className="text-muted-foreground tabular-nums">{angle}°</span>
        </div>
        <Slider
          aria-label="Gradient angle"
          min={0}
          max={360}
          value={[angle]}
          onValueChange={(value) => setAngle(Array.isArray(value) ? value[0] : value)}
        />
      </div>

      <Button type="button" variant="outline" onClick={copyCss} className="cursor-pointer">
        {copied ? <CheckIcon className="text-teal-400" /> : <CopyIcon />}
        {copied ? "Copied" : "Copy CSS"}
      </Button>
    </div>
  );
}
