"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { CheckIcon, PipetteIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  CHANNEL_META,
  COLOR_FORMATS,
  clamp,
  formatColor,
  getChannels,
  hsvaToRgba,
  isLightColor,
  parseColor,
  setChannel,
  toCss,
  type ColorFormat,
  type Hsva,
} from "./lib/color-utils";

// Checkerboard pattern shown behind transparent colors
export const checkerboard: CSSProperties = {
  backgroundImage:
    "repeating-conic-gradient(#d4d4d8 0% 25%, #ffffff 0% 50%)",
  backgroundSize: "8px 8px",
};

const HUE_GRADIENT =
  "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)";

// Turns a pointer position into a 0 to 1 fraction on each axis
function usePointerDrag(onMove: (x: number, y: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const update = (event: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    onMove(
      clamp((event.clientX - rect.left) / rect.width),
      clamp((event.clientY - rect.top) / rect.height),
    );
  };

  return {
    ref,
    dragging,
    handlers: {
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        update(event);
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
        if (dragging) update(event);
      },
      onPointerUp: () => setDragging(false),
      onPointerCancel: () => setDragging(false),
    },
  };
}

const thumbClassName =
  "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white ring-1 ring-black/20 transition-transform";

type ColorProps = {
  color: Hsva;
  onChange: (color: Hsva) => void;
  className?: string;
};

// Saturation (x) and brightness (y) area for the current hue
export function ColorArea({ color, onChange, className }: ColorProps) {
  const { ref, dragging, handlers } = usePointerDrag((x, y) =>
    onChange({ ...color, s: x * 100, v: (1 - y) * 100 }),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 1;
    const moves: Record<string, Partial<Hsva>> = {
      ArrowLeft: { s: clamp(color.s - step, 0, 100) },
      ArrowRight: { s: clamp(color.s + step, 0, 100) },
      ArrowUp: { v: clamp(color.v + step, 0, 100) },
      ArrowDown: { v: clamp(color.v - step, 0, 100) },
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    onChange({ ...color, ...moves[event.key] });
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Saturation and brightness"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(color.s)}
      aria-valuetext={`Saturation ${Math.round(color.s)}%, brightness ${Math.round(color.v)}%`}
      onKeyDown={handleKeyDown}
      {...handlers}
      className={cn(
        "relative h-40 w-full cursor-crosshair touch-none rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, hsl(${color.h}, 100%, 50%))`,
      }}
    >
      <span
        className={cn(thumbClassName, dragging && "scale-125")}
        style={{
          left: `${color.s}%`,
          top: `${100 - color.v}%`,
          backgroundColor: formatColor({ ...color, a: 1 }, "hex"),
        }}
      />
    </div>
  );
}

type ColorSliderProps = ColorProps & {
  channel: "hue" | "alpha";
};

// Horizontal hue or alpha slider with a gradient track
export function ColorSlider({
  channel,
  color,
  onChange,
  className,
}: ColorSliderProps) {
  const isHue = channel === "hue";
  const value = isHue ? color.h / 360 : color.a;

  const { ref, dragging, handlers } = usePointerDrag((x) =>
    onChange(isHue ? { ...color, h: x * 360 } : { ...color, a: Math.round(x * 100) / 100 }),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey ? 10 : 1) / 100;
    const deltas: Record<string, number> = {
      ArrowLeft: -step,
      ArrowDown: -step,
      ArrowRight: step,
      ArrowUp: step,
      Home: -1,
      End: 1,
    };
    if (deltas[event.key] === undefined) return;
    event.preventDefault();
    const next = clamp(value + deltas[event.key]);
    onChange(isHue ? { ...color, h: next * 360 } : { ...color, a: Math.round(next * 100) / 100 });
  };

  const { r, g, b } = hsvaToRgba(color);

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={isHue ? "Hue" : "Opacity"}
      aria-valuemin={0}
      aria-valuemax={isHue ? 360 : 100}
      aria-valuenow={Math.round(isHue ? color.h : color.a * 100)}
      aria-valuetext={
        isHue ? `${Math.round(color.h)} degrees` : `${Math.round(color.a * 100)}%`
      }
      onKeyDown={handleKeyDown}
      {...handlers}
      className={cn(
        "relative h-3 w-full cursor-pointer touch-none rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      style={isHue ? { backgroundImage: HUE_GRADIENT } : checkerboard}
    >
      {!isHue && (
        <span
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(${r}, ${g}, ${b}, 0), rgb(${r}, ${g}, ${b}))`,
          }}
        />
      )}
      <span
        className={cn(thumbClassName, "top-1/2", dragging && "scale-125")}
        style={{
          left: `${value * 100}%`,
          backgroundColor: isHue
            ? `hsl(${color.h}, 100%, 50%)`
            : toCss(color),
        }}
      />
    </div>
  );
}

type ColorSwatchProps = {
  color: Hsva;
  label?: string;
  selected?: boolean;
  onSelect?: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const swatchSizes = {
  sm: "size-6 rounded-md",
  md: "size-8 rounded-lg",
  lg: "size-10 rounded-lg",
};

// A single color chip, rendered as a button when it can be selected
export function ColorSwatch({
  color,
  label,
  selected,
  onSelect,
  size = "md",
  className,
}: ColorSwatchProps) {
  const fill = (
    <span
      className="absolute inset-0 flex items-center justify-center ring-1 ring-inset ring-black/10 dark:ring-white/15"
      style={{ backgroundColor: toCss(color), borderRadius: "inherit" }}
    >
      {selected && (
        <CheckIcon
          className={cn(
            "size-3.5",
            isLightColor(color) ? "text-gray-950" : "text-white",
          )}
        />
      )}
    </span>
  );

  const shared = cn(
    "relative shrink-0 overflow-hidden",
    swatchSizes[size],
    className,
  );

  if (!onSelect) {
    return (
      <span className={shared} style={checkerboard} role="img" aria-label={label ?? formatColor(color, "hex")}>
        {fill}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={label ?? `Select ${formatColor(color, "hex")}`}
      aria-pressed={selected}
      className={cn(
        shared,
        "cursor-pointer outline-none transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:scale-100",
        selected && "ring-2 ring-foreground ring-offset-2 ring-offset-background",
      )}
      style={checkerboard}
    >
      {fill}
    </button>
  );
}

type EyeDropperResult = { sRGBHex: string };
type EyeDropperApi = { open: () => Promise<EyeDropperResult> };

// Picks a color from anywhere on screen. Renders nothing when the
// browser has no EyeDropper API (Firefox and Safari today).
export function EyeDropperButton({
  onPick,
  className,
}: {
  onPick: (color: Hsva) => void;
  className?: string;
}) {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported("EyeDropper" in window);
  }, []);

  if (!supported) return null;

  const pick = async () => {
    const EyeDropper = (window as unknown as { EyeDropper: new () => EyeDropperApi })
      .EyeDropper;
    try {
      const result = await new EyeDropper().open();
      const parsed = parseColor(result.sRGBHex);
      if (parsed) onPick(parsed);
    } catch {
      // The user pressed Escape, nothing to do
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={pick}
      aria-label="Pick a color from the screen"
      className={cn("shrink-0 cursor-pointer", className)}
    >
      <PipetteIcon />
    </Button>
  );
}

// Text input that keeps a local draft while focused and commits valid colors
function ColorTextInput({
  color,
  onChange,
  format,
  ariaLabel,
  id,
  className,
}: ColorProps & { format: ColorFormat | "css"; ariaLabel?: string; id?: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const formatted = formatColor(color, format);
  const invalid = draft !== null && parseColor(draft) === null;

  const commit = (value: string) => {
    const parsed = parseColor(value);
    if (parsed) onChange(format === "hex" ? { ...parsed, a: color.a } : parsed);
  };

  return (
    <Input
      id={id}
      value={draft ?? formatted}
      aria-label={ariaLabel}
      aria-invalid={invalid}
      spellCheck={false}
      onFocus={() => setDraft(formatted)}
      onChange={(event) => {
        setDraft(event.target.value);
        commit(event.target.value);
      }}
      onBlur={() => setDraft(null)}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur();
      }}
      className={cn("font-mono uppercase", className)}
    />
  );
}

type ColorFieldProps = ColorProps & {
  format: ColorFormat;
  onFormatChange: (format: ColorFormat) => void;
  showAlpha?: boolean;
};

// Format select with HEX text or three channel inputs, plus opacity
export function ColorField({
  color,
  onChange,
  format,
  onFormatChange,
  showAlpha = true,
  className,
}: ColorFieldProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Select
        value={format}
        onValueChange={(next) => next && onFormatChange(next as ColorFormat)}
      >
        <SelectTrigger aria-label="Color format" className="w-24 shrink-0 cursor-pointer">
          <SelectValue>
            {(value: ColorFormat) =>
              COLOR_FORMATS.find((item) => item.value === value)?.label
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {COLOR_FORMATS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {format === "hex" ? (
        <ColorTextInput
          color={color}
          onChange={onChange}
          format="hex"
          ariaLabel="Hex value"
          className="min-w-0 flex-1"
        />
      ) : (
        <div className="flex min-w-0 flex-1 gap-1">
          {getChannels(color, format).map((channel, index) => (
            <Input
              key={CHANNEL_META[format].labels[index]}
              type="number"
              inputMode="numeric"
              min={0}
              max={CHANNEL_META[format].max[index]}
              step={CHANNEL_META[format].step?.[index] ?? 1}
              value={channel}
              aria-label={CHANNEL_META[format].labels[index]}
              onChange={(event) =>
                onChange(
                  setChannel(color, format, index, Number(event.target.value) || 0),
                )
              }
              className="min-w-0 flex-1 px-1.5 text-center tabular-nums"
            />
          ))}
        </div>
      )}

      {showAlpha && (
        <div className="relative w-16 shrink-0">
          <Input
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            value={Math.round(color.a * 100)}
            aria-label="Opacity percent"
            onChange={(event) =>
              onChange({
                ...color,
                a: clamp((Number(event.target.value) || 0) / 100),
              })
            }
            className="pr-5 tabular-nums"
          />
          <span className="text-muted-foreground pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-xs">
            %
          </span>
        </div>
      )}
    </div>
  );
}

export { ColorTextInput };
