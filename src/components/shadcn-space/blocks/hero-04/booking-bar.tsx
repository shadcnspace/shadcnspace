"use client";

import { useEffect, useState, type SyntheticEvent } from "react";
import type { DateRange } from "react-day-picker";
import {
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  Minus,
  Plus,
  Search,
  Tag,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Room } from "@/components/shadcn-space/blocks/hero-04/data";
import { cn } from "@/lib/utils";

const NIGHT_MS = 1000 * 60 * 60 * 24;
// The stay suggested when the page opens: three nights, two weeks from today
const START_IN_DAYS = 14;
const STAY_NIGHTS = 3;

const BUDGET_OPTIONS = [
  { id: "any", label: "Any budget", maxPrice: Infinity },
  { id: "under-300", label: "Under $300 / night", maxPrice: 300 },
  { id: "300-450", label: "$300 - $450 / night", maxPrice: 450 },
  { id: "450-plus", label: "$450+ / night", maxPrice: Infinity, minPrice: 450 },
] as const;

const segmentTriggerClass =
  "flex h-14 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-full border-0 bg-transparent px-5 text-left font-normal shadow-none transition-colors hover:bg-muted/70 dark:bg-transparent dark:hover:bg-muted/70";

const formatDay = (date?: Date) =>
  date?.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

type BookingBarProps = {
  rooms: Room[];
  roomIndex: number;
  onRoomChange: (index: number) => void;
  isHighlighted: boolean;
};

const BookingBar = ({
  rooms,
  roomIndex,
  onRoomChange,
  isHighlighted,
}: BookingBarProps) => {
  const [range, setRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const [budgetId, setBudgetId] = useState<string>("any");
  const [message, setMessage] = useState("");
  const [roomOpen, setRoomOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);

  // Dates depend on today, so they are filled in after mount
  useEffect(() => {
    const from = new Date();
    from.setDate(from.getDate() + START_IN_DAYS);
    const to = new Date(from);
    to.setDate(to.getDate() + STAY_NIGHTS);
    setRange({ from, to });
  }, []);

  const room = rooms[roomIndex];
  const guestCount = Math.min(guests, room.maxGuests);
  const activeBudget =
    BUDGET_OPTIONS.find((b) => b.id === budgetId) ?? BUDGET_OPTIONS[0];
  const nights =
    range?.from && range.to
      ? Math.round((range.to.getTime() - range.from.getTime()) / NIGHT_MS)
      : 0;
  const total = (Math.max(nights, 1) * room.price).toLocaleString("en-US");

  const dateSummary =
    range?.from && range?.to
      ? `${formatDay(range.from)} - ${formatDay(range.to)}`
      : range?.from
        ? `${formatDay(range.from)} - Check-out`
        : "Add dates";

  const reserve = (event: SyntheticEvent) => {
    event.preventDefault();
    if (nights <= 0) {
      setMessage("Pick your check-in and check-out dates.");
      return;
    }
    setMessage(
      `${room.name} is available for ${nights} ${nights === 1 ? "night" : "nights"} ($${total} total).`
    );
  };

  const form = (
    <form
      aria-label="Book a stay"
      onSubmit={reserve}
      className="flex w-full flex-col gap-2 md:flex-row md:items-center md:gap-0"
    >
      {/* 1. Villa / Suite */}
      <div className="min-w-0 md:flex-[1.15]">
        <Popover open={roomOpen} onOpenChange={setRoomOpen}>
          <PopoverTrigger render={<Button variant="ghost" className={segmentTriggerClass} />}>
            <span className="flex min-w-0 items-center gap-3">
              <BedDouble className="size-5 shrink-0 text-foreground/80" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold leading-tight text-foreground">
                  Villa &amp; Suite
                </span>
                <span className="truncate text-xs leading-tight text-muted-foreground">
                  {room.name}
                </span>
              </span>
            </span>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-1.5" align="start" sideOffset={12}>
            <div className="flex flex-col gap-0.5">
              {rooms.map((item, idx) => {
                const isSelected = idx === roomIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onRoomChange(idx);
                      setRoomOpen(false);
                      setMessage("");
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted",
                      isSelected && "bg-muted font-medium"
                    )}
                  >
                    <div>
                      <p className="text-xs font-medium text-foreground">{item.name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        ${item.price} / night · {item.maxGuests} guests
                      </p>
                    </div>
                    {isSelected && <Check className="size-3.5 text-foreground" />}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="hidden h-8 w-px shrink-0 bg-border md:block" aria-hidden="true" />

      {/* 2. Dates */}
      <div className="min-w-0 md:flex-1">
        <Popover>
          <PopoverTrigger render={<Button variant="ghost" className={segmentTriggerClass} />}>
            <span className="flex min-w-0 items-center gap-3">
              <CalendarDays className="size-5 shrink-0 text-foreground/80" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold leading-tight text-foreground">
                  Dates
                </span>
                <span className="truncate text-xs leading-tight text-muted-foreground">
                  {dateSummary}
                </span>
              </span>
            </span>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start" sideOffset={12}>
            <Calendar
              mode="range"
              selected={range}
              onSelect={(next) => {
                setRange(next);
                setMessage("");
              }}
              disabled={{ before: new Date() }}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="hidden h-8 w-px shrink-0 bg-border md:block" aria-hidden="true" />

      {/* 3. Guests */}
      <div className="min-w-0 md:flex-1">
        <Popover>
          <PopoverTrigger render={<Button variant="ghost" className={segmentTriggerClass} />}>
            <span className="flex min-w-0 items-center gap-3">
              <Users className="size-5 shrink-0 text-foreground/80" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold leading-tight text-foreground">
                  Guests
                </span>
                <span className="truncate text-xs leading-tight text-muted-foreground">
                  {guestCount} {guestCount === 1 ? "Guest" : "Guests"}
                </span>
              </span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent className="w-60 gap-2 p-4" align="start" sideOffset={12}>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium">Guests</span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label="Remove one guest"
                  disabled={guestCount <= 1}
                  onClick={() => setGuests(guestCount - 1)}
                  className="cursor-pointer rounded-full"
                >
                  <Minus className="size-3.5" />
                </Button>
                <span className="w-5 text-center text-sm tabular-nums" aria-live="polite">
                  {guestCount}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label="Add one guest"
                  disabled={guestCount >= room.maxGuests}
                  onClick={() => setGuests(guestCount + 1)}
                  className="cursor-pointer rounded-full"
                >
                  <Plus className="size-3.5" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {room.name} sleeps up to {room.maxGuests}.
            </p>
          </PopoverContent>
        </Popover>
      </div>

      <div className="hidden h-8 w-px shrink-0 bg-border md:block" aria-hidden="true" />

      {/* 4. Budget */}
      <div className="min-w-0 md:flex-1">
        <Popover open={budgetOpen} onOpenChange={setBudgetOpen}>
          <PopoverTrigger render={<Button variant="ghost" className={segmentTriggerClass} />}>
            <span className="flex min-w-0 items-center gap-3">
              <Tag className="size-5 shrink-0 text-foreground/80" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold leading-tight text-foreground">
                  Budget
                </span>
                <span className="truncate text-xs leading-tight text-muted-foreground">
                  {activeBudget.label}
                </span>
              </span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </PopoverTrigger>
          <PopoverContent className="w-52 p-1.5" align="start" sideOffset={12}>
            <div className="flex flex-col gap-0.5">
              {BUDGET_OPTIONS.map((option) => {
                const isSelected = option.id === budgetId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setBudgetId(option.id);
                      setBudgetOpen(false);
                      setMessage("");
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors hover:bg-muted",
                      isSelected && "bg-muted font-medium"
                    )}
                  >
                    <span>{option.label}</span>
                    {isSelected && <Check className="size-3.5 text-foreground" />}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* 5. CTA */}
      <Button
        type="submit"
        className="h-14 shrink-0 cursor-pointer gap-2 rounded-full bg-amber-300 px-7 text-sm font-medium text-neutral-950 hover:bg-amber-200"
      >
        <Search className="size-4" aria-hidden="true" />
        Search Stays
      </Button>
    </form>
  );

  const status = (
    <p role="status" className="px-4 pt-2.5 text-center text-xs text-muted-foreground empty:hidden md:text-white/90">
      {message}
    </p>
  );

  return (
    <div className="w-full">
      <div className="hidden flex-col md:flex">
        <div
          className={cn(
            "flex items-center rounded-full bg-background p-2 text-foreground shadow-2xl ring-0 ring-amber-300 transition-shadow duration-500",
            isHighlighted && "ring-4"
          )}
        >
          {form}
        </div>
        {status}
      </div>

      <Drawer>
        <DrawerTrigger
          render={
            <Button
              className={cn(
                "h-12 w-full cursor-pointer gap-2 rounded-full bg-amber-300 px-6 text-neutral-950 ring-0 ring-white hover:bg-amber-200 md:hidden",
                isHighlighted && "ring-4"
              )}
            />
          }
        >
          <Search className="size-4" aria-hidden="true" />
          Search Stays · {room.name}
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Book your stay</DrawerTitle>
            <DrawerDescription>
              {room.name}, ${room.price} per night
            </DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-3 overflow-auto p-4">
            {form}
            {status}
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default BookingBar;
