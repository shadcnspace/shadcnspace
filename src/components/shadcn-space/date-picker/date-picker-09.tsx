"use client";

import { useState } from "react";
import { CalendarIcon, Check, Repeat } from "lucide-react";
import { addDays, addMonths, format, startOfDay } from "date-fns";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const frequencies = ["Daily", "Weekly", "Monthly"] as const;
const weekdays = [
  { day: 1, label: "Mon" },
  { day: 2, label: "Tue" },
  { day: 3, label: "Wed" },
  { day: 4, label: "Thu" },
  { day: 5, label: "Fri" },
  { day: 6, label: "Sat" },
  { day: 0, label: "Sun" },
];
const PREVIEW = 4;

type Frequency = (typeof frequencies)[number];

// The first few dates on which the task will run, from the start date onwards.
const nextDates = (start: Date, frequency: Frequency, days: number[]) => {
  if (frequency === "Monthly") return Array.from({ length: PREVIEW }, (_, index) => addMonths(start, index));
  if (frequency === "Daily") return Array.from({ length: PREVIEW }, (_, index) => addDays(start, index));
  // Four weeks always hold at least four matches, as one weekday is always selected.
  return Array.from({ length: PREVIEW * 7 }, (_, index) => addDays(start, index))
    .filter((date) => days.includes(date.getDay()))
    .slice(0, PREVIEW);
};

const DatePickerDemo = () => {
  const [start, setStart] = useState(() => startOfDay(new Date()));
  const [frequency, setFrequency] = useState<Frequency>("Weekly");
  const [days, setDays] = useState(() => [new Date().getDay()]);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const dates = nextDates(start, frequency, days);

  const toggleDay = (day: number) => {
    setSaved(false);
    setDays((current) => {
      if (!current.includes(day)) return [...current, day];
      return current.length > 1 ? current.filter((item) => item !== day) : current;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Repeat task</CardTitle>
          <CardDescription>Send the weekly report</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button variant="outline" className="w-full justify-start font-normal" aria-label="Start date">
                  <CalendarIcon className="text-muted-foreground" />
                  Starts {format(start, "EEE, MMM d")}
                </Button>
              }
            />
            <PopoverContent align="start" className="w-auto p-0">
              <Calendar
                mode="single"
                required
                selected={start}
                defaultMonth={start}
                onSelect={(next) => {
                  setStart(next);
                  setSaved(false);
                  setOpen(false);
                }}
                disabled={{ before: startOfDay(new Date()) }}
                className="p-3"
              />
            </PopoverContent>
          </Popover>

          <div role="group" aria-label="Repeat" className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
            {frequencies.map((item) => (
              <Button
                key={item}
                size="sm"
                variant={frequency === item ? "default" : "ghost"}
                aria-pressed={frequency === item}
                onClick={() => {
                  setFrequency(item);
                  setSaved(false);
                }}
              >
                {item}
              </Button>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {frequency === "Weekly" && (
              <motion.div
                role="group"
                aria-label="Repeat on"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="grid grid-cols-7 gap-1 overflow-hidden"
              >
                {weekdays.map(({ day, label }) => (
                  <Button
                    key={day}
                    size="sm"
                    variant={days.includes(day) ? "default" : "outline"}
                    aria-pressed={days.includes(day)}
                    onClick={() => toggleDay(day)}
                    className="px-0"
                  >
                    {label}
                  </Button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col gap-2 border-t border-border pt-3">
            <p className="text-sm font-medium text-foreground">Next {PREVIEW} dates</p>
            <ul className="flex flex-col gap-1.5" aria-live="polite">
              <AnimatePresence initial={false} mode="popLayout">
                {dates.map((date) => (
                  <motion.li
                    key={date.toISOString()}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-foreground"
                  >
                    <Repeat className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    {format(date, "EEEE, MMM d")}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </CardContent>

        <CardFooter>
          <Button className="w-full" variant={saved ? "outline" : "default"} onClick={() => setSaved(true)}>
            {saved && <Check aria-hidden="true" />}
            {saved ? "Schedule saved" : "Save schedule"}
          </Button>
        </CardFooter>
      </Card>
    </MotionConfig>
  );
};

export default DatePickerDemo;
