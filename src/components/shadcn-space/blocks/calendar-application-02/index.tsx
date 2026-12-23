"use client";

import { useEffect, useRef, useState } from "react";
import { addDays, format } from "date-fns";
import { CalendarPlus, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Appointment = {
  id: string;
  /** yyyy-MM-dd */
  date: string;
  /** minutes from midnight */
  start: number;
  end: number;
  client: string;
  avatar?: string;
};

const DAY_START = 9 * 60;
const DAY_END = 18 * 60;
const SLOT = 30;
const SLOT_HEIGHT = 40;
const SLOTS = (DAY_END - DAY_START) / SLOT;
const AVATAR = "https://images.shadcnspace.com/assets/shadcn-dashboard/profile";

const SEEDS: [number, number, number, string, string?][] = [
  [0, 9.5, 10.5, "Maya Chen", `${AVATAR}/user-1.webp`],
  [0, 11, 11.5, "Leo Park", `${AVATAR}/user-2.webp`],
  [0, 14, 15.5, "Priya Nair", `${AVATAR}/user-3.webp`],
  [0, 16.5, 17, "Sam Rivera", `${AVATAR}/user-4.webp`],
  [1, 10, 11, "Noah Kim", `${AVATAR}/user-5.webp`],
  [1, 15, 16, "Ava Singh", `${AVATAR}/user-6.webp`],
];

const formatMinutes = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function CalendarApplication02() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [today, setToday] = useState<Date | null>(null);
  const [day, setDay] = useState<Date>(new Date(2026, 0, 1));
  const [items, setItems] = useState<Appointment[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);

  // Dates depend on the visitor's clock, so they are set after mount.
  useEffect(() => {
    const now = new Date();
    setToday(now);
    setDay(now);
    setItems(
      SEEDS.map(([offset, start, end, client, avatar], i) => ({
        id: `a-${i}`,
        date: format(addDays(now, offset), "yyyy-MM-dd"),
        start: start * 60,
        end: end * 60,
        client,
        avatar,
      })),
    );
  }, []);

  if (!today) return <div className="mx-auto h-130 w-full max-w-4xl rounded-xl border bg-card" />;

  const dayKey = format(day, "yyyy-MM-dd");
  const dayItems = items.filter((a) => a.date === dayKey);
  const selected = dayItems.find((a) => a.id === selectedId) ?? null;
  const bookedMinutes = dayItems.reduce((sum, a) => sum + (a.end - a.start), 0);
  const freeSlots = SLOTS - bookedMinutes / SLOT;

  const range = drag
    ? {
        start: DAY_START + Math.min(drag.from, drag.to) * SLOT,
        end: DAY_START + (Math.max(drag.from, drag.to) + 1) * SLOT,
      }
    : null;
  const overlaps = (start: number, end: number) =>
    dayItems.some((a) => start < a.end && end > a.start);
  const ghostBlocked = range ? overlaps(range.start, range.end) : false;

  const slotAt = (clientY: number) => {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return Math.max(0, Math.min(SLOTS - 1, Math.floor((clientY - rect.top) / SLOT_HEIGHT)));
  };

  const finishDrag = () => {
    if (range && !ghostBlocked) {
      const id = `a-${Date.now()}`;
      setItems((prev) => [
        ...prev,
        { id, date: dayKey, start: range.start, end: range.end, client: "New appointment" },
      ]);
      setSelectedId(id);
    }
    setDrag(null);
  };

  const changeDay = (next: Date) => {
    setDay(next);
    setSelectedId(null);
  };

  return (
    <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs md:grid-cols-[1fr_16rem]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage src={`${AVATAR}/user-7.webp`} alt="Dr. Elena Torres" />
              <AvatarFallback>ET</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-sm font-semibold leading-tight">Dr. Elena Torres</h2>
              <p className="text-xs text-muted-foreground">
                {dayItems.length} booked · {freeSlots} free slots
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous day"
              className="size-8 hover:cursor-pointer"
              onClick={() => changeDay(addDays(day, -1))}
            >
              <ChevronLeft />
            </Button>
            <span className="min-w-28 text-center text-sm font-medium">
              {format(day, "EEE, MMM d")}
            </span>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next day"
              className="size-8 hover:cursor-pointer"
              onClick={() => changeDay(addDays(day, 1))}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>

        <div className="max-h-120 overflow-y-auto">
          <div className="flex">
            <div className="w-16 shrink-0">
              {Array.from({ length: SLOTS }, (_, i) => (
                <div
                  key={i}
                  className="pr-2 text-right text-[10px] text-muted-foreground"
                  style={{ height: SLOT_HEIGHT }}
                >
                  {i % 2 === 0 ? formatMinutes(DAY_START + i * SLOT) : ""}
                </div>
              ))}
            </div>

            <div
              ref={gridRef}
              role="presentation"
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                const slot = slotAt(e.clientY);
                setSelectedId(null);
                setDrag({ from: slot, to: slot });
              }}
              onPointerMove={(e) => {
                if (drag) setDrag({ ...drag, to: slotAt(e.clientY) });
              }}
              onPointerUp={finishDrag}
              onPointerCancel={() => setDrag(null)}
              className="relative flex-1 cursor-crosshair touch-pan-y select-none border-l"
              style={{ height: SLOTS * SLOT_HEIGHT }}
            >
              {Array.from({ length: SLOTS }, (_, i) => (
                <div
                  key={i}
                  className={cn("border-b", i % 2 === 0 ? "border-border" : "border-dashed border-border/60")}
                  style={{ height: SLOT_HEIGHT }}
                />
              ))}

              {dayItems.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setSelectedId(a.id)}
                  className={cn(
                    "absolute inset-x-1.5 flex cursor-pointer items-center gap-2 overflow-hidden rounded-md border-l-2 border-primary bg-primary/10 px-2 text-left text-xs transition-colors hover:bg-primary/15",
                    selectedId === a.id && "bg-primary/20 ring-2 ring-primary",
                  )}
                  style={{
                    top: ((a.start - DAY_START) / SLOT) * SLOT_HEIGHT + 1,
                    height: ((a.end - a.start) / SLOT) * SLOT_HEIGHT - 2,
                  }}
                >
                  <Avatar className="size-6 shrink-0">
                    <AvatarImage src={a.avatar} alt={a.client} />
                    <AvatarFallback className="text-[10px]">{initials(a.client)}</AvatarFallback>
                  </Avatar>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{a.client}</span>
                    {a.end - a.start > SLOT && (
                      <span className="block truncate text-muted-foreground">
                        {formatMinutes(a.start)} – {formatMinutes(a.end)}
                      </span>
                    )}
                  </span>
                </button>
              ))}

              {range && (
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-1.5 rounded-md border-2 border-dashed px-2 py-1 text-xs font-medium",
                    ghostBlocked
                      ? "border-destructive bg-destructive/10 text-destructive"
                      : "border-primary bg-primary/10 text-primary",
                  )}
                  style={{
                    top: ((range.start - DAY_START) / SLOT) * SLOT_HEIGHT + 1,
                    height: ((range.end - range.start) / SLOT) * SLOT_HEIGHT - 2,
                  }}
                >
                  {ghostBlocked ? "Already booked" : `${formatMinutes(range.start)} – ${formatMinutes(range.end)}`}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <aside className="border-t bg-muted/30 p-4 md:border-l md:border-t-0">
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarImage src={selected.avatar} alt={selected.client} />
                <AvatarFallback>{initials(selected.client)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{selected.client}</p>
                <p className="text-xs text-muted-foreground">
                  {formatMinutes(selected.start)} – {formatMinutes(selected.end)}
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="client-name" className="text-xs font-medium">
                Client name
              </label>
              <Input
                id="client-name"
                value={selected.client}
                onChange={(e) =>
                  setItems((prev) =>
                    prev.map((a) => (a.id === selected.id ? { ...a, client: e.target.value } : a)),
                  )
                }
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-1.5 text-destructive hover:cursor-pointer hover:text-destructive"
              onClick={() => {
                setItems((prev) => prev.filter((a) => a.id !== selected.id));
                setSelectedId(null);
              }}
            >
              <Trash2 />
              Cancel appointment
            </Button>
          </div>
        ) : (
          <div className="flex h-full min-h-40 flex-col items-center justify-center gap-2 text-center">
            <CalendarPlus className="size-7 text-muted-foreground" />
            <p className="text-sm font-medium">Book a slot</p>
            <p className="text-xs text-muted-foreground">
              Drag over free time on the schedule to book it, or click an appointment to edit it.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
