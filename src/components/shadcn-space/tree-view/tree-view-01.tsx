"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  AppWindow,
  Blocks,
  Check,
  Component,
  Copy,
  FolderTree,
  LayoutTemplate,
  ListChecks,
  Megaphone,
  MousePointerClick,
  PanelLeft,
  Plane,
  Smartphone,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Leaf = { name: string; label: string; icon: LucideIcon };
type Branch = { id: string; label: string; icon: LucideIcon; items: Leaf[] };

const branches: Branch[] = [
  {
    id: "blocks",
    label: "Blocks",
    icon: Blocks,
    items: [
      { name: "hero-01", label: "Hero", icon: Megaphone },
      { name: "pricing-01", label: "Pricing", icon: Tag },
      { name: "sidebar-01", label: "Sidebar", icon: PanelLeft },
    ],
  },
  {
    id: "components",
    label: "Components",
    icon: Component,
    items: [
      { name: "select-01", label: "Select", icon: ListChecks },
      { name: "tree-view-01", label: "Tree View", icon: FolderTree },
      { name: "button-01", label: "Button", icon: MousePointerClick },
    ],
  },
  {
    id: "pages",
    label: "Pages",
    icon: LayoutTemplate,
    items: [
      { name: "landing-page-11", label: "Health", icon: AppWindow },
      { name: "landing-page-12", label: "Mobile app", icon: Smartphone },
      { name: "landing-page-13", label: "Travel", icon: Plane },
    ],
  },
];

/* The drawing is 320 wide: three equal columns. */
const WIDTH = 320;
const DEPTH = 32;
const column = (index: number) => 53 + index * 107;

/** A line down, across and down again, with rounded corners. */
const route = (from: number, to: number) => {
  const half = DEPTH / 2;
  if (from === to) return `M${from} 0 V${DEPTH}`;
  const side = to > from ? 1 : -1;
  const bend = Math.min(8, Math.abs(to - from) / 2);
  return `M${from} 0 V${half - bend} Q${from} ${half} ${from + side * bend} ${half} H${to - side * bend} Q${to} ${half} ${to} ${half + bend} V${DEPTH}`;
};

/** Joins one node to the row under it and lights the chosen way. */
function Joint({ from, to, lit }: { from: number; to: number[]; lit: number }) {
  return (
    <svg width={WIDTH} height={DEPTH} aria-hidden className="block overflow-visible">
      {to.map((target) => (
        <path key={target} d={route(from, target)} fill="none" strokeWidth={1.5} className="stroke-border" />
      ))}
      <motion.path
        key={`${from}-${lit}`}
        d={route(from, lit)}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35 }}
        className="stroke-primary"
      />
      <motion.circle
        key={`dot-${from}-${lit}`}
        cx={lit}
        cy={DEPTH}
        r={3.5}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3 }}
        className="fill-primary"
      />
    </svg>
  );
}

export default function SiteTree() {
  const [branch, setBranch] = useState(1);
  const [leaf, setLeaf] = useState(1);
  const [copied, setCopied] = useState(false);

  const active = branches[branch];
  const item = active.items[leaf];
  const command = `npx shadcn@latest add @shadcn-space/${item.name}`;
  const columns = [0, 1, 2].map(column);

  const copy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex w-80 max-w-full flex-col items-center">
        <div className="flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg">
          <span className="size-3 rounded-full bg-chart-4" />
          Shadcn Space
        </div>

        <Joint from={WIDTH / 2} to={columns} lit={column(branch)} />

        <div role="group" aria-label="Sections" className="flex w-80 gap-2 px-1 pt-1">
          {branches.map((entry, index) => {
            const Icon = entry.icon;
            const current = index === branch;
            return (
              <Button
                key={entry.id}
                variant="ghost"
                render={<motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }} />}
                onClick={() => {
                  setBranch(index);
                  setLeaf(0);
                }}
                aria-pressed={current}
                className={cn(
                  "h-auto min-w-0 flex-1 shrink cursor-pointer flex-col gap-1.5 rounded-xl border-border bg-card px-0 py-2.5 text-xs font-semibold transition-colors hover:bg-card dark:hover:bg-card",
                  current ? "border-primary shadow-md" : "text-muted-foreground hover:border-primary/40",
                )}
              >
                <span className={cn("flex size-7 items-center justify-center rounded-lg transition-colors", current ? "bg-primary text-primary-foreground" : "bg-muted")}>
                  <Icon className="size-4" />
                </span>
                {entry.label}
              </Button>
            );
          })}
        </div>

        <Joint from={column(branch)} to={columns} lit={column(leaf)} />

        <div role="group" aria-label={active.label} className="flex w-80 gap-2 px-1 pt-1">
          <AnimatePresence mode="popLayout" initial={false}>
            {active.items.map((entry, index) => {
              const Icon = entry.icon;
              const current = index === leaf;
              return (
                <Button
                  key={entry.name}
                  variant="ghost"
                  render={
                    <motion.button
                      initial={{ opacity: 0, y: -16, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ type: "spring", stiffness: 380, damping: 24, delay: index * 0.06 }}
                      whileHover={{ y: -3 }}
                    />
                  }
                  onClick={() => setLeaf(index)}
                  aria-pressed={current}
                  className={cn(
                    "h-auto min-w-0 flex-1 shrink cursor-pointer flex-col gap-1.5 rounded-xl px-0 py-2.5 text-xs transition-colors",
                    current
                      ? "border-primary bg-muted shadow-md hover:bg-muted dark:hover:bg-muted"
                      : "border-dashed border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-card dark:hover:bg-card",
                  )}
                >
                  <Icon className="size-4" />
                  <span className="max-w-full truncate px-1">{entry.label}</span>
                </Button>
              );
            })}
          </AnimatePresence>
        </div>

        <Joint from={column(leaf)} to={[WIDTH / 2]} lit={WIDTH / 2} />

        {/* The end of the branch: how to add the chosen item. */}
        <div className="flex w-full items-center gap-2 rounded-xl border bg-card py-1.5 pr-1.5 pl-3 shadow-md">
          <span aria-live="polite" className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-xs whitespace-nowrap">
            <motion.span key={command} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-block">
              <span className="text-muted-foreground">add </span>
              @shadcn-space/{item.name}
            </motion.span>
          </span>
          <Button variant="outline" size="icon-sm" onClick={copy} aria-label={copied ? "Command copied" : "Copy install command"} className="cursor-pointer">
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
      </div>
    </MotionConfig>
  );
}
