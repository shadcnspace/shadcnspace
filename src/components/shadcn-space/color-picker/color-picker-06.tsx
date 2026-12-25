"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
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
} from "@/components/shadcn-space/color-picker/color-primitives";
import {
  formatColor,
  hexToHsva,
  isSameColor,
  type Hsva,
} from "@/components/shadcn-space/color-picker/lib/color-utils";

const MAX_SAVED = 10;

const initialSaved = ["#fb923c", "#fcd34d", "#2dd4bf", "#3b82f6", "#38bdf8", "#030712"].map(
  (hex) => hexToHsva(hex) as Hsva,
);

export default function ColorPicker06() {
  const [saved, setSaved] = useState<Hsva[]>(initialSaved);
  const [selected, setSelected] = useState<Hsva>(initialSaved[3]);
  const [draft, setDraft] = useState<Hsva>(hexToHsva("#8b5cf6") as Hsva);
  const [open, setOpen] = useState(false);

  const isFull = saved.length >= MAX_SAVED;

  const saveDraft = () => {
    if (!saved.some((item) => isSameColor(item, draft))) {
      setSaved((current) => [...current, draft]);
    }
    setSelected(draft);
    setOpen(false);
  };

  return (
    <div className="bg-background flex w-full max-w-xs flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-foreground text-sm font-medium">Saved</p>
        <span className="text-muted-foreground text-xs tabular-nums">
          {saved.length} of {MAX_SAVED}
        </span>
      </div>

      <div role="group" aria-label="Saved colors" className="flex flex-wrap gap-1.5">
        {saved.map((item) => (
          <ColorSwatch
            key={formatColor(item, "hex")}
            color={item}
            size="sm"
            selected={isSameColor(item, selected)}
            onSelect={() => setSelected(item)}
          />
        ))}

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            disabled={isFull}
            render={
              <Button
                variant="outline"
                size="icon-xs"
                aria-label="Add a color"
                className="size-6 cursor-pointer rounded-md border-dashed"
              />
            }
          >
            <PlusIcon />
          </PopoverTrigger>
          <PopoverContent className="flex w-64 flex-col gap-3">
            <ColorArea color={draft} onChange={setDraft} className="h-32" />
            <ColorSlider channel="hue" color={draft} onChange={setDraft} />
            <div className="flex items-center gap-2">
              <ColorTextInput
                color={draft}
                onChange={setDraft}
                format="hex"
                ariaLabel="Hex value"
                className="h-8 flex-1"
              />
              <Button type="button" size="sm" onClick={saveDraft} className="cursor-pointer">
                Save
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <p className="text-muted-foreground font-mono text-xs uppercase">
        Selected {formatColor(selected, "hex")}
      </p>
    </div>
  );
}
