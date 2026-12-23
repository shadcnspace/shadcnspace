"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  Hammer,
  Lightbulb,
  Megaphone,
  Minus,
  Palette,
  Plus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Point = { x: number; y: number };
type Idea = Point & { label: string };
type Branch = Point & {
  label: string;
  icon: LucideIcon;
  fill: string;
  keep: string;
  soft: string;
  stroke: string;
  ideas: Idea[];
};

/* Positions are on a 320 by 400 map with the main topic in the middle. */
const center: Point = { x: 160, y: 200 };

const branches: Branch[] = [
  {
    label: "Design",
    icon: Palette,
    x: 78,
    y: 132,
    fill: "bg-chart-3",
    keep: "hover:bg-chart-3 aria-expanded:bg-chart-3 dark:hover:bg-chart-3",
    soft: "border-chart-3",
    stroke: "stroke-chart-3",
    ideas: [
      { label: "Moodboard", x: 56, y: 72 },
      { label: "Prototype", x: 104, y: 24 },
    ],
  },
  {
    label: "Marketing",
    icon: Megaphone,
    x: 242,
    y: 132,
    fill: "bg-chart-1",
    keep: "hover:bg-chart-1 aria-expanded:bg-chart-1 dark:hover:bg-chart-1",
    soft: "border-chart-1",
    stroke: "stroke-chart-1",
    ideas: [
      { label: "Teaser clip", x: 264, y: 72 },
      { label: "Newsletter", x: 216, y: 24 },
    ],
  },
  {
    label: "Build",
    icon: Hammer,
    x: 78,
    y: 268,
    fill: "bg-chart-2",
    keep: "hover:bg-chart-2 aria-expanded:bg-chart-2 dark:hover:bg-chart-2",
    soft: "border-chart-2",
    stroke: "stroke-chart-2",
    ideas: [
      { label: "Web app", x: 56, y: 328 },
      { label: "Public API", x: 104, y: 376 },
    ],
  },
  {
    label: "Revenue",
    icon: Wallet,
    x: 242,
    y: 268,
    fill: "bg-chart-5",
    keep: "hover:bg-chart-5 aria-expanded:bg-chart-5 dark:hover:bg-chart-5",
    soft: "border-chart-5",
    stroke: "stroke-chart-5",
    ideas: [
      { label: "Pro plan", x: 264, y: 328 },
      { label: "Team seats", x: 216, y: 376 },
    ],
  },
];

const curve = (from: Point, to: Point) =>
  `M${from.x} ${from.y} C${from.x} ${(from.y + to.y) / 2} ${(from.x + to.x) / 2} ${to.y} ${to.x} ${to.y}`;

const at = ({ x, y }: Point) => ({ left: x, top: y });
const spring = { type: "spring", stiffness: 300, damping: 22 } as const;

export default function MindMapTree() {
  const [open, setOpen] = useState<string[]>(["Design", "Revenue"]);
  const allOpen = open.length === branches.length;
  const shown = branches.reduce((sum, branch) => sum + (open.includes(branch.label) ? branch.ideas.length : 0), 0);

  const toggle = (label: string) =>
    setOpen((current) => (current.includes(label) ? current.filter((item) => item !== label) : [...current, label]));

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex w-80 max-w-full flex-col gap-3">
        <div className="relative h-100 w-80">
          <svg width="320" height="400" aria-hidden className="absolute inset-0 overflow-visible">
            {branches.map((branch, index) => (
              <g key={branch.label} fill="none" strokeLinecap="round" className={branch.stroke}>
                <motion.path
                  d={curve(center, branch)}
                  strokeWidth="4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                />
                <AnimatePresence>
                  {open.includes(branch.label) &&
                    branch.ideas.map((idea) => (
                      <motion.path
                        key={idea.label}
                        d={curve(branch, idea)}
                        strokeWidth="2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        exit={{ pathLength: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                      />
                    ))}
                </AnimatePresence>
              </g>
            ))}
          </svg>

          <motion.div
            style={at(center)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={spring}
            className="absolute flex size-23 -translate-1/2 flex-col items-center justify-center gap-1 rounded-full bg-primary text-center text-primary-foreground shadow-xl"
          >
            <Lightbulb className="size-5" />
            <span className="text-xs leading-tight font-bold">
              Product
              <br />
              launch
            </span>
          </motion.div>

          {branches.map((branch, index) => {
            const Icon = branch.icon;
            const expanded = open.includes(branch.label);
            return (
              <div key={branch.label}>
                <Button
                  variant="ghost"
                  style={at(branch)}
                  render={
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      transition={spring}
                    />
                  }
                  onClick={() => toggle(branch.label)}
                  aria-expanded={expanded}
                  className={cn(
                    "absolute h-9 -translate-1/2 cursor-pointer gap-1.5 rounded-full border-0 pr-1.5 pl-3 text-xs font-bold text-background shadow-lg transition-colors hover:text-background active:not-aria-[haspopup]:-translate-y-1/2 aria-expanded:text-background dark:text-foreground dark:hover:text-foreground dark:aria-expanded:text-foreground",
                    branch.fill,
                    branch.keep,
                  )}
                >
                  <Icon className="size-3.5" />
                  {branch.label}
                  <motion.span
                    key={String(expanded)}
                    initial={{ rotate: -90 }}
                    animate={{ rotate: 0 }}
                    className="flex size-6 items-center justify-center rounded-full bg-background text-foreground"
                  >
                    {expanded ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </motion.span>
                </Button>

                <AnimatePresence>
                  {expanded &&
                    branch.ideas.map((idea, order) => (
                      <Badge
                        key={idea.label}
                        variant="outline"
                        render={
                          <motion.span
                            initial={{ ...at(branch), scale: 0, opacity: 0 }}
                            animate={{ ...at(idea), scale: 1, opacity: 1 }}
                            exit={{ ...at(branch), scale: 0, opacity: 0 }}
                            transition={{ ...spring, delay: order * 0.07 }}
                          />
                        }
                        className={cn(
                          "absolute z-10 h-8 -translate-1/2 border-2 bg-card px-3 font-semibold shadow-sm transition-colors",
                          branch.soft,
                        )}
                      >
                        {idea.label}
                      </Badge>
                    ))}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between rounded-xl border bg-card py-1.5 pr-1.5 pl-3">
          <span aria-live="polite" className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground tabular-nums">{shown}</span> ideas on the map
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(allOpen ? [] : branches.map((branch) => branch.label))}
            className="cursor-pointer"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </Button>
        </div>
      </div>
    </MotionConfig>
  );
}
