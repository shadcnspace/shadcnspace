"use client";

import { useState } from "react";
import { CalendarIcon, Check, Send } from "lucide-react";
import { format, set, startOfDay } from "date-fns";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";

const LIMIT = 280;

const DatePickerDemo = () => {
  const [text, setText] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("09:00");
  const [open, setOpen] = useState(false);
  const [scheduledFor, setScheduledFor] = useState<Date | null>(null);

  const [hours, minutes] = time.split(":").map(Number);
  const publishAt = date && time ? set(date, { hours, minutes }) : null;
  const inPast = publishAt !== null && publishAt <= new Date();
  const ready = text.trim().length > 0 && publishAt !== null && !inPast;

  const reset = () => {
    setText("");
    setDate(undefined);
    setScheduledFor(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Schedule a post</CardTitle>
          <CardDescription>Write now, publish later.</CardDescription>
        </CardHeader>

        <AnimatePresence mode="wait" initial={false}>
          {scheduledFor ? (
            <motion.div key="done" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CardContent className="flex flex-col gap-4">
                <div className="relative mx-auto w-20">
                  <motion.div
                    initial={{ rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 160, damping: 14 }}
                    className="origin-top overflow-hidden rounded-xl border border-border text-center"
                  >
                    <p className="bg-primary py-1 text-xs font-medium text-primary-foreground uppercase">
                      {format(scheduledFor, "MMM")}
                    </p>
                    <p className="py-2 text-3xl font-semibold text-foreground tabular-nums">{format(scheduledFor, "d")}</p>
                  </motion.div>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.5 }}
                    className="absolute -right-2 -bottom-2 flex size-7 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground"
                  >
                    <Check className="size-4" />
                  </motion.span>
                </div>
                <p className="text-center text-sm font-medium text-foreground">Post scheduled</p>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col gap-2 rounded-lg border border-border p-3"
                >
                  <p className="text-sm break-words whitespace-pre-wrap text-foreground">{text}</p>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarIcon className="size-3.5" aria-hidden="true" />
                    Will be posted {format(scheduledFor, "EEEE, MMM d 'at' h:mm a")}
                  </p>
                </motion.div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => setScheduledFor(null)}>
                    Edit
                  </Button>
                  <Button size="sm" onClick={reset}>
                    New post
                  </Button>
                </div>
              </CardContent>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
              <CardContent className="flex flex-col gap-3">
                <Textarea
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  maxLength={LIMIT}
                  placeholder="What is happening?"
                  aria-label="Post text"
                  className="min-h-24"
                />
                <p className="text-right text-xs text-muted-foreground tabular-nums">{LIMIT - text.length} characters left</p>

                <div className="flex gap-2">
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger
                      render={
                        <Button variant="outline" className="flex-1 justify-start font-normal" aria-label="Publish date">
                          <CalendarIcon className="text-muted-foreground" />
                          {date ? format(date, "MMM d, yyyy") : "Pick a date"}
                        </Button>
                      }
                    />
                    <PopoverContent align="start" className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(next) => {
                          setDate(next);
                          setOpen(false);
                        }}
                        disabled={{ before: startOfDay(new Date()) }}
                        className="p-3"
                      />
                    </PopoverContent>
                  </Popover>
                  <Input type="time" value={time} onChange={(event) => setTime(event.target.value)} aria-label="Publish time" className="w-32" />
                </div>
                {inPast && <p className="text-xs text-destructive">Choose a time later than now.</p>}
              </CardContent>

              <CardFooter>
                <Button className="w-full" disabled={!ready} onClick={() => setScheduledFor(publishAt)}>
                  <Send aria-hidden="true" />
                  Schedule post
                </Button>
              </CardFooter>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </MotionConfig>
  );
};

export default DatePickerDemo;
