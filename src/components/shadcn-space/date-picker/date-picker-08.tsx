"use client";

import { useState, type ComponentProps, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { addDays, format, isSameDay, startOfDay } from "date-fns";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

// Sample meetings, placed relative to today so the calendar is never empty.
const createMeetings = () => {
  const today = startOfDay(new Date());
  return [
    { id: 1, date: today, time: "09:30", title: "Team stand-up" },
    { id: 2, date: today, time: "14:00", title: "Design review" },
    { id: 3, date: addDays(today, 2), time: "11:00", title: "Client call" },
    { id: 4, date: addDays(today, 5), time: "16:00", title: "Sprint planning" },
  ];
};

// A day with meetings gets a dot under its number.
const DayWithDot = ({ children, ...props }: ComponentProps<typeof CalendarDayButton>) => (
  <CalendarDayButton {...props}>
    {children}
    {props.modifiers.hasMeeting && <span className="size-1 rounded-full bg-current" />}
  </CalendarDayButton>
);

const DatePickerDemo = () => {
  const [meetings, setMeetings] = useState(createMeetings);
  const [date, setDate] = useState(() => startOfDay(new Date()));
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("10:00");

  const dayMeetings = meetings
    .filter((meeting) => isSameDay(meeting.date, date))
    .sort((a, b) => a.time.localeCompare(b.time));

  const addMeeting = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !time) return;
    setMeetings((current) => [
      ...current,
      { id: current.length + 1, date, time, title: title.trim() },
    ]);
    setTitle("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <Card className="w-full max-w-xs">
        <CardHeader>
          <CardTitle>Meeting agenda</CardTitle>
          <CardDescription>A dot marks a day with meetings.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-4">
          <Calendar
            mode="single"
            required
            selected={date}
            onSelect={setDate}
            modifiers={{ hasMeeting: meetings.map((meeting) => meeting.date) }}
            components={{ DayButton: DayWithDot }}
          />

          <div className="flex w-full flex-col gap-2 border-t border-border pt-3" aria-live="polite">
            <p className="text-sm font-medium text-foreground">
              {format(date, "EEEE, MMM d")}
              <span className="font-normal text-muted-foreground">
                {" "}
                · {dayMeetings.length}{" "}
                {dayMeetings.length === 1 ? "meeting" : "meetings"}
              </span>
            </p>

            <ul className="flex flex-col gap-1.5">
              <AnimatePresence initial={false} mode="popLayout">
                {dayMeetings.map((meeting) => (
                  <motion.li
                    key={meeting.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 rounded-md border border-border px-3 py-2 text-sm text-foreground"
                  >
                    <span className="font-medium tabular-nums">{meeting.time}</span>
                    <span className="min-w-0 truncate text-muted-foreground">
                      {meeting.title}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <form onSubmit={addMeeting} className="w-full">
              <InputGroup>
                <InputGroupInput
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="New meeting"
                  required
                  aria-label="New meeting title"
                  className="min-w-0"
                />
                <InputGroupInput
                  type="time"
                  required
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  aria-label="Meeting time"
                  className="w-28 flex-none border-l"
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="submit"
                    variant="default"
                    size="icon-xs"
                    aria-label="Add meeting"
                  >
                    <Plus aria-hidden="true" />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </form>
          </div>
        </CardContent>
      </Card>
    </MotionConfig>
  );
};

export default DatePickerDemo;
