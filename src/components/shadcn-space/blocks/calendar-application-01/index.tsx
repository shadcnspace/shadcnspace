"use client";

import { useEffect, useMemo, useState } from "react";
import { addDays, format, isSameDay } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import BookingDialog from "@/components/shadcn-space/blocks/calendar-application-01/booking-dialog";
import {
  DAY_END,
  DAY_START,
  ROOMS,
  STATUSES,
  STATUS_MAP,
  buildBookings,
  formatMinutes,
  type Booking,
  type BookingDraft,
} from "@/components/shadcn-space/blocks/calendar-application-01/data";

const HOUR_HEIGHT = 56;
const HOURS = Array.from({ length: (DAY_END - DAY_START) / 60 }, (_, i) => DAY_START / 60 + i);
const BODY_HEIGHT = ((DAY_END - DAY_START) / 60) * HOUR_HEIGHT;

const blankDraft = (date: Date, roomId = ROOMS[0].id, start = 9 * 60): BookingDraft => ({
  roomId,
  date: format(date, "yyyy-MM-dd"),
  start,
  end: Math.min(start + 60, DAY_END),
  title: "",
  status: "booked",
});

export default function CalendarApplication01() {
  const [today, setToday] = useState<Date | null>(null);
  const [day, setDay] = useState<Date>(new Date(2026, 0, 1));
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [dialog, setDialog] = useState<{ open: boolean; key: number; draft: BookingDraft }>({
    open: false,
    key: 0,
    draft: blankDraft(new Date(2026, 0, 1)),
  });

  // Dates depend on the visitor's clock, so they are set after mount.
  useEffect(() => {
    const now = new Date();
    setToday(now);
    setDay(now);
    setBookings(buildBookings(now));
  }, []);

  const dayKey = format(day, "yyyy-MM-dd");
  const dayBookings = useMemo(
    () => bookings.filter((b) => b.date === dayKey),
    [bookings, dayKey],
  );

  if (!today) return <div className="h-180 w-full rounded-xl border bg-card" />;

  const hasConflict = (draft: BookingDraft) =>
    bookings.some(
      (b) =>
        b.id !== draft.id &&
        b.roomId === draft.roomId &&
        b.date === draft.date &&
        draft.start < b.end &&
        draft.end > b.start,
    );

  const openNew = (roomId?: string, start?: number) =>
    setDialog((d) => ({ open: true, key: d.key + 1, draft: blankDraft(day, roomId, start) }));

  const openEdit = (booking: Booking) =>
    setDialog((d) => ({ open: true, key: d.key + 1, draft: booking }));

  const save = (draft: BookingDraft) => {
    setBookings((prev) =>
      draft.id
        ? prev.map((b) => (b.id === draft.id ? ({ ...draft, id: draft.id } as Booking) : b))
        : [...prev, { ...draft, id: `b-${Date.now()}` }],
    );
    setDialog((d) => ({ ...d, open: false }));
  };

  const remove = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    setDialog((d) => ({ ...d, open: false }));
  };

  const nowMinutes = today.getHours() * 60 + today.getMinutes();
  const showNow = isSameDay(day, today) && nowMinutes >= DAY_START && nowMinutes <= DAY_END;
  const columns = `4rem repeat(${ROOMS.length}, minmax(9rem, 1fr))`;

  return (
    <div className="w-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous day"
            className="size-8 hover:cursor-pointer"
            onClick={() => setDay((d) => addDays(d, -1))}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next day"
            className="size-8 hover:cursor-pointer"
            onClick={() => setDay((d) => addDays(d, 1))}
          >
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="hover:cursor-pointer"
            onClick={() => setDay(today)}
          >
            Today
          </Button>
          <div className="ml-2">
            <h2 className="text-base font-semibold leading-tight">{format(day, "EEEE, MMMM d")}</h2>
            <p className="text-xs text-muted-foreground">
              {dayBookings.length} {dayBookings.length === 1 ? "booking" : "bookings"} across{" "}
              {ROOMS.length} rooms
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ul className="hidden items-center gap-3 text-xs text-muted-foreground sm:flex">
            {STATUSES.map((s) => (
              <li key={s.id} className="flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full", s.dot)} />
                {s.label}
              </li>
            ))}
          </ul>
          <Button size="sm" className="gap-1.5 hover:cursor-pointer" onClick={() => openNew()}>
            <Plus />
            Add booking
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-190">
          <div className="grid border-b" style={{ gridTemplateColumns: columns }}>
            <div />
            {ROOMS.map((room) => (
              <div key={room.id} className="border-l px-3 py-2">
                <p className="text-sm font-semibold">{room.name}</p>
                <p className="text-xs text-muted-foreground">{room.seats} seats</p>
              </div>
            ))}
          </div>

          <div className="max-h-140 overflow-y-auto">
            <div className="relative grid" style={{ gridTemplateColumns: columns, height: BODY_HEIGHT }}>
              <div className="relative">
                {HOURS.slice(1).map((h) => (
                  <span
                    key={h}
                    className="absolute right-2 -translate-y-1/2 text-[10px] text-muted-foreground"
                    style={{ top: (h - DAY_START / 60) * HOUR_HEIGHT }}
                  >
                    {formatMinutes(h * 60)}
                  </span>
                ))}
              </div>

              {ROOMS.map((room) => (
                <div
                  key={room.id}
                  role="presentation"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const hour = Math.floor((e.clientY - rect.top) / HOUR_HEIGHT);
                    openNew(room.id, DAY_START + hour * 60);
                  }}
                  className="relative cursor-pointer border-l"
                >
                  {HOURS.map((h) => (
                    <div
                      key={h}
                      className="border-b hover:bg-muted/30"
                      style={{ height: HOUR_HEIGHT }}
                    />
                  ))}

                  {dayBookings
                    .filter((b) => b.roomId === room.id)
                    .map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEdit(b);
                        }}
                        className={cn(
                          "absolute inset-x-1 overflow-hidden rounded-md border-l-2 px-2 py-1 text-left text-xs",
                          STATUS_MAP[b.status].block,
                        )}
                        style={{
                          top: ((b.start - DAY_START) / 60) * HOUR_HEIGHT + 1,
                          height: ((b.end - b.start) / 60) * HOUR_HEIGHT - 2,
                        }}
                      >
                        <span className="block truncate font-semibold">{b.title}</span>
                        <span className="block truncate opacity-70">
                          {formatMinutes(b.start)} – {formatMinutes(b.end)}
                        </span>
                      </button>
                    ))}
                </div>
              ))}

              {showNow && (
                <div
                  className="pointer-events-none absolute inset-x-0 z-10 flex items-center"
                  style={{ top: ((nowMinutes - DAY_START) / 60) * HOUR_HEIGHT }}
                >
                  <span className="ml-[3.75rem] size-2 rounded-full bg-rose-500" />
                  <span className="h-px flex-1 bg-rose-500" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <BookingDialog
        open={dialog.open}
        formKey={dialog.key}
        draft={dialog.draft}
        hasConflict={hasConflict}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        onSave={save}
        onDelete={remove}
      />
    </div>
  );
}
