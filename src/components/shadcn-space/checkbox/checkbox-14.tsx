"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const rows = [
  { row: "A", price: 12, booked: [3, 4] },
  { row: "B", price: 12, booked: [1, 7, 8] },
  { row: "C", price: 18, booked: [5] },
  { row: "D", price: 18, booked: [2, 3] },
];

const seatNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
const MAX_SEATS = 4;

const CheckboxDemo = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [booked, setBooked] = useState(false);

  const total = selected.reduce((sum, seat) => sum + (rows.find(({ row }) => seat.startsWith(row))?.price ?? 0), 0);
  const seats = [...selected].sort();

  const toggle = (seat: string, checked: boolean) =>
    setSelected((current) => (checked ? [...current, seat] : current.filter((item) => item !== seat)));

  const reset = () => {
    setSelected([]);
    setBooked(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full max-w-sm overflow-hidden rounded-xl border border-border bg-background">
        <div inert={booked} className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">Pick your seats</p>
            <p className="text-xs text-muted-foreground">Up to {MAX_SEATS}</p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div className="h-1.5 w-3/4 rounded-full bg-sky-400/60" />
            <p className="text-xs text-muted-foreground">Screen</p>
          </div>

          <div role="group" aria-label="Seats" className="flex flex-col items-center gap-2">
            {rows.map(({ row, price, booked: taken }) => (
              <div key={row} className="flex items-center gap-1.5">
                <span className="w-4 text-xs text-muted-foreground">{row}</span>
                {seatNumbers.map((number) => {
                  const seat = `${row}${number}`;
                  const checked = selected.includes(seat);
                  const isTaken = taken.includes(number);
                  return (
                    <Checkbox
                      key={seat}
                      checked={checked}
                      disabled={isTaken || (!checked && selected.length >= MAX_SEATS)}
                      onCheckedChange={(value) => toggle(seat, value)}
                      aria-label={`Seat ${seat}, ${isTaken ? "booked" : `$${price}`}`}
                      className={cn(
                        "size-7 rounded-t-lg rounded-b-sm data-checked:border-teal-400 data-checked:bg-teal-400 dark:data-checked:bg-teal-400",
                        price > 12 && "border-amber-300",
                        isTaken && "border-transparent bg-muted-foreground/40 dark:bg-muted-foreground/40",
                        number === 5 && "ml-4",
                      )}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <ul className="flex justify-center gap-4 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <span className="size-3 rounded-sm border border-input" /> $12
            </li>
            <li className="flex items-center gap-1.5">
              <span className="size-3 rounded-sm border border-amber-300" /> $18
            </li>
            <li className="flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-teal-400" /> Yours
            </li>
            <li className="flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-muted-foreground/40" /> Booked
            </li>
          </ul>

          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <div aria-live="polite">
              <p className="text-sm font-medium text-foreground tabular-nums">${total}</p>
              <p className="text-xs text-muted-foreground">{seats.length ? seats.join(", ") : "No seats selected"}</p>
            </div>
            <Button size="sm" disabled={!selected.length} onClick={() => setBooked(true)}>
              Book seats
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {booked && (
            <motion.div
              role="status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-background/95 p-6"
            >
              <motion.div
                initial={{ y: 120, rotate: -6, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="w-full max-w-64 overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="flex flex-col gap-1 bg-teal-400/15 p-4 text-center">
                  <p className="text-sm font-medium text-foreground">Booking confirmed</p>
                  <p className="text-xs text-muted-foreground">Screen 2, today at 7:30 PM</p>
                </div>
                <div className="flex flex-col items-center gap-4 border-t border-dashed border-border p-4">
                  <ul className="flex gap-2">
                    {seats.map((seat, index) => (
                      <motion.li
                        key={seat}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.35 + index * 0.12 }}
                        className="flex size-10 items-center justify-center rounded-lg bg-teal-400/15 text-sm font-medium text-teal-400"
                      >
                        {seat}
                      </motion.li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted-foreground tabular-nums">Total paid ${total}</p>
                  <Button variant="outline" size="sm" autoFocus onClick={reset}>
                    Book again
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default CheckboxDemo;
