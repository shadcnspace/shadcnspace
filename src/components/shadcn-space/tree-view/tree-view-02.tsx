"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Task = { id: string; label: string; person: number; name: string };
type Group = { id: string; label: string; bar: string; check: string; tasks: Task[] };

const groups: Group[] = [
  {
    id: "design",
    label: "Design system",
    bar: "**:data-[slot=progress-indicator]:bg-chart-3",
    check: "data-checked:border-chart-3 data-checked:bg-chart-3 dark:data-checked:bg-chart-3",
    tasks: [
      { id: "tokens", label: "Color tokens", person: 1, name: "Ava" },
      { id: "type", label: "Type scale", person: 2, name: "Noah" },
      { id: "icons", label: "Icon set", person: 3, name: "Mia" },
    ],
  },
  {
    id: "build",
    label: "Build screens",
    bar: "**:data-[slot=progress-indicator]:bg-chart-2",
    check: "data-checked:border-chart-2 data-checked:bg-chart-2 dark:data-checked:bg-chart-2",
    tasks: [
      { id: "auth", label: "Sign in flow", person: 4, name: "Liam" },
      { id: "dash", label: "Dashboard", person: 5, name: "Zoe" },
      { id: "billing", label: "Billing page", person: 6, name: "Eli" },
    ],
  },
  {
    id: "launch",
    label: "Launch week",
    bar: "**:data-[slot=progress-indicator]:bg-chart-5",
    check: "data-checked:border-chart-5 data-checked:bg-chart-5 dark:data-checked:bg-chart-5",
    tasks: [
      { id: "docs", label: "Write docs", person: 7, name: "Ivy" },
      { id: "video", label: "Demo video", person: 8, name: "Kai" },
      { id: "post", label: "Announcement", person: 9, name: "Uma" },
    ],
  },
];

const total = groups.reduce((sum, group) => sum + group.tasks.length, 0);
const avatarUrl = (person: number) => `https://images.shadcnspace.com/assets/profiles/user-${person}.jpg`;
const spring = { type: "spring", stiffness: 320, damping: 30 } as const;

export default function TaskTree() {
  const [done, setDone] = useState<string[]>(["tokens", "type", "auth"]);
  const [open, setOpen] = useState<string | null>("design");

  const percent = Math.round((done.length / total) * 100);

  const toggle = (ids: string[], value: boolean) =>
    setDone((current) => {
      const rest = current.filter((id) => !ids.includes(id));
      return value ? [...rest, ...ids] : rest;
    });

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-80 max-w-full rounded-2xl border bg-card p-3 shadow-lg">
        <div className="flex items-center gap-3 px-1 pb-3">
          <span className="relative flex size-12 items-center justify-center">
            <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0 -rotate-90">
              <circle cx="24" cy="24" r="21" fill="none" strokeWidth="5" className="stroke-muted" />
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: done.length / total }}
                transition={spring}
                className="stroke-primary"
              />
            </svg>
            <span className="text-xs font-bold tabular-nums">{percent}%</span>
          </span>
          <div>
            <p className="text-sm font-semibold">Spring release</p>
            <p aria-live="polite" className="text-xs text-muted-foreground">
              {done.length} of {total} tasks done
            </p>
          </div>
        </div>

        <ul className="flex flex-col gap-2">
          {groups.map((group) => {
            const ids = group.tasks.map((task) => task.id);
            const count = ids.filter((id) => done.includes(id)).length;
            const complete = count === ids.length;
            const expanded = open === group.id;
            return (
              <li key={group.id}>
                <Collapsible
                  open={expanded}
                  onOpenChange={(value) => setOpen(value ? group.id : null)}
                  className={cn("rounded-xl border transition-colors", expanded && "bg-muted/50")}
                >
                <div className="flex items-center gap-2.5 p-2.5">
                  <Checkbox
                    checked={complete}
                    indeterminate={count > 0 && !complete}
                    onCheckedChange={(value) => toggle(ids, value)}
                    aria-label={`Mark all of ${group.label}`}
                    className={cn("cursor-pointer data-indeterminate:border-foreground/40 data-indeterminate:before:h-0.5 data-indeterminate:before:w-2 data-indeterminate:before:rounded-full data-indeterminate:before:bg-foreground data-indeterminate:[&_svg]:hidden", group.check)}
                  />
                  <div className="min-w-0 flex-1">
                    <CollapsibleTrigger
                      render={<Button variant="ghost" />}
                      className="h-auto w-full min-w-0 cursor-pointer justify-between gap-2 rounded-md border-0 p-0 hover:bg-transparent aria-expanded:bg-transparent dark:hover:bg-transparent"
                    >
                      <span className="min-w-0 flex-1 truncate text-left">{group.label}</span>
                      <motion.span
                        key={`${count}`}
                        initial={{ scale: 1.5 }}
                        animate={{ scale: 1 }}
                        className="text-xs text-muted-foreground tabular-nums"
                      >
                        {count}/{ids.length}
                      </motion.span>
                      <motion.span animate={{ rotate: expanded ? 180 : 0 }} className="text-muted-foreground">
                        <ChevronDown />
                      </motion.span>
                    </CollapsibleTrigger>
                    <Progress
                      value={(count / ids.length) * 100}
                      aria-label={`${group.label} progress`}
                      className={cn("mt-1.5 **:data-[slot=progress-track]:h-1.5", group.bar)}
                    />
                  </div>
                </div>

                <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-all data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
                  <ul>
                      {group.tasks.map((task, index) => {
                        const checked = done.includes(task.id);
                        return (
                          <motion.li
                            key={task.id}
                            initial={{ x: -12, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.05 + index * 0.06 }}
                            className="relative pr-2.5 pb-1 pl-9 last:pb-2.5"
                          >
                            {/* Elbow branch back to the parent task. */}
                            <span aria-hidden className="absolute top-0 left-4.5 h-4.5 w-3 rounded-bl-lg border-b border-l border-foreground/20" />
                            {index < group.tasks.length - 1 && (
                              <span aria-hidden className="absolute top-0 bottom-0 left-4.5 border-l border-foreground/20" />
                            )}
                            <label className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border bg-card px-2 transition-transform hover:translate-x-0.5">
                              <Checkbox
                                checked={checked}
                                onCheckedChange={(value) => toggle([task.id], value)}
                                className={group.check}
                              />
                              <span className={cn("relative min-w-0 truncate text-xs font-medium transition-colors", checked && "text-muted-foreground")}>
                                {task.label}
                                <motion.span
                                  aria-hidden
                                  className="absolute top-1/2 left-0 h-px w-full origin-left bg-current"
                                  initial={false}
                                  animate={{ scaleX: checked ? 1 : 0 }}
                                />
                              </span>
                              <Avatar size="sm" className="ml-auto">
                                <AvatarImage src={avatarUrl(task.person)} alt={task.name} />
                                <AvatarFallback>{task.name[0]}</AvatarFallback>
                              </Avatar>
                            </label>
                          </motion.li>
                        );
                      })}
                  </ul>
                </CollapsibleContent>
                </Collapsible>
              </li>
            );
          })}
        </ul>
      </div>
    </MotionConfig>
  );
}
