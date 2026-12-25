"use client";

import { useState } from "react";
import { PlusIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ColorArea,
  ColorSlider,
  ColorSwatch,
  ColorTextInput,
  checkerboard,
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  isSameColor,
  toCss,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";
import { cn } from "@/lib/utils";

type SavedColor = { id: number; name: string; color: Hsva };

const initialSaved: SavedColor[] = [
  { id: 1, name: "Primary", color: hexToHsva("#3b82f6") as Hsva },
  { id: 2, name: "Accent", color: hexToHsva("#fb923c") as Hsva },
  { id: 3, name: "Success", color: hexToHsva("#2dd4bf") as Hsva },
  { id: 4, name: "Warning", color: hexToHsva("#fcd34d") as Hsva },
  { id: 5, name: "Info", color: hexToHsva("#38bdf8") as Hsva },
];

export default function ColorPicker07() {
  const [saved, setSaved] = useState<SavedColor[]>(initialSaved);
  const [selectedId, setSelectedId] = useState(1);
  const [draft, setDraft] = useState<Hsva>(hexToHsva("#030712") as Hsva);

  const alreadySaved = saved.some((item) => isSameColor(item.color, draft));

  const addColor = () => {
    if (alreadySaved) return;
    const id = Date.now();
    setSaved((current) => [
      ...current,
      { id, name: `Color ${current.length + 1}`, color: draft },
    ]);
    setSelectedId(id);
  };

  const removeColor = (id: number) => {
    setSaved((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-4 rounded-xl border border-border p-4">
      <div className="flex flex-col gap-1">
        <p className="text-foreground text-sm font-medium">Saved colors</p>
        <p className="text-muted-foreground text-xs">
          Pick a saved color or add a new one by hex value.
        </p>
      </div>

      <ul className="grid grid-cols-4 gap-3">
        {saved.map((item) => (
          <li key={item.id} className="group relative flex flex-col items-center gap-1.5">
            <ColorSwatch
              color={item.color}
              size="lg"
              label={`Select ${item.name}`}
              selected={item.id === selectedId}
              onSelect={() => setSelectedId(item.id)}
              className="size-auto aspect-square w-full"
            />
            <Button
              type="button"
              variant="outline"
              size="icon-xs"
              onClick={() => removeColor(item.id)}
              aria-label={`Remove ${item.name}`}
              className="bg-background absolute -top-1.5 -right-1.5 size-5 cursor-pointer rounded-full opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
            >
              <XIcon className="size-3" />
            </Button>
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "text-xs",
                  item.id === selectedId ? "text-foreground font-medium" : "text-muted-foreground",
                )}
              >
                {item.name}
              </span>
              <span className="text-muted-foreground font-mono text-xs uppercase">
                {formatColor(item.color, "hex")}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2 border-t border-border pt-4">
        <Popover>
          <PopoverTrigger
            aria-label={`Choose new color, current ${formatColor(draft, "hex")}`}
            className="relative size-8 shrink-0 cursor-pointer overflow-hidden rounded-lg outline-none transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            style={checkerboard}
          >
            <span
              className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/15"
              style={{ backgroundColor: toCss(draft), borderRadius: "inherit" }}
            />
          </PopoverTrigger>
          <PopoverContent align="start" className="flex w-64 flex-col gap-3">
            <ColorArea color={draft} onChange={setDraft} className="h-32" />
            <ColorSlider channel="hue" color={draft} onChange={setDraft} />
          </PopoverContent>
        </Popover>
        <ColorTextInput
          color={draft}
          onChange={setDraft}
          format="hex"
          ariaLabel="New color hex value"
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          onClick={addColor}
          disabled={alreadySaved}
          className="cursor-pointer"
        >
          <PlusIcon />
          Add
        </Button>
      </div>
    </div>
  );
}
