"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckIcon, PlusIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Task = { id: number; text: string; done: boolean };

const initialTasks: Task[] = [
  { id: 1, text: "Review the pricing page copy", done: false },
  { id: 2, text: "Ship onboarding emails", done: true },
  { id: 3, text: "Prepare the launch checklist", done: false },
];

export default function AnimatedList06() {
  const reduce = useReducedMotion();
  const [tasks, setTasks] = useState(initialTasks);
  const [draft, setDraft] = useState("");

  const add = () => {
    const text = draft.trim();
    if (!text) return;
    setTasks((current) => [{ id: Date.now(), text, done: false }, ...current]);
    setDraft("");
  };

  const toggle = (id: number) =>
    setTasks((current) => {
      const updated = current.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
      return [...updated.filter((task) => !task.done), ...updated.filter((task) => task.done)];
    });

  const remove = (id: number) => setTasks((current) => current.filter((task) => task.id !== id));

  const open = tasks.filter((task) => !task.done).length;

  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-foreground text-sm font-medium">Today</p>
        <span className="text-muted-foreground text-xs tabular-nums">{open} open</span>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
        className="flex gap-2"
      >
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a task"
          aria-label="New task"
        />
        <Button type="submit" size="icon" disabled={!draft.trim()} aria-label="Add task" className="cursor-pointer">
          <PlusIcon />
        </Button>
      </form>

      <ul className="flex flex-col gap-1.5">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.li
              key={task.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, x: 24 }}
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
              className="overflow-hidden"
            >
              <div className="group hover:bg-muted/50 flex items-center gap-3 rounded-lg border border-border px-3 py-2">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={task.done}
                  aria-label={task.text}
                  onClick={() => toggle(task.id)}
                  className={cn(
                    "flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors",
                    task.done ? "border-teal-400 bg-teal-400 text-white" : "border-border hover:border-teal-400",
                  )}
                >
                  {task.done && <CheckIcon className="size-3" />}
                </button>
                <span
                  className={cn(
                    "flex-1 text-sm transition-colors",
                    task.done ? "text-muted-foreground line-through" : "text-foreground",
                  )}
                >
                  {task.text}
                </span>
                <button
                  type="button"
                  onClick={() => remove(task.id)}
                  aria-label={`Delete ${task.text}`}
                  className="text-muted-foreground hover:text-foreground flex size-6 cursor-pointer items-center justify-center rounded-md opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <XIcon className="size-3.5" />
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
