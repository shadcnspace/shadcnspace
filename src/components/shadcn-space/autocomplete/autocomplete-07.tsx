"use client";

import { useId, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Suggestion = { name: string; count: number };

const SUGGESTIONS: Suggestion[] = [
  { name: "Accordion", count: 12 },
  { name: "Alert", count: 8 },
  { name: "Avatar", count: 15 },
  { name: "Badge", count: 29 },
  { name: "Banner", count: 4 },
  { name: "Breadcrumb", count: 6 },
  { name: "Button", count: 32 },
  { name: "Calendar", count: 14 },
  { name: "Card", count: 41 },
  { name: "Carousel", count: 9 },
  { name: "Checkbox", count: 11 },
  { name: "Combobox", count: 7 },
  { name: "Dialog", count: 18 },
  { name: "Drawer", count: 5 },
  { name: "Dropdown", count: 13 },
  { name: "Form", count: 22 },
  { name: "Input", count: 26 },
  { name: "Pagination", count: 10 },
  { name: "Popover", count: 6 },
  { name: "Progress", count: 9 },
  { name: "Select", count: 17 },
  { name: "Sidebar", count: 3 },
  { name: "Slider", count: 8 },
  { name: "Table", count: 19 },
  { name: "Tabs", count: 16 },
  { name: "Tooltip", count: 7 },
];

const MAX_RESULTS = 5;
const SPRING = { type: "spring", stiffness: 420, damping: 36 } as const;

type Autocomplete07Props = {
  suggestions?: Suggestion[];
  placeholder?: string;
  className?: string;
};

export default function Autocomplete07({
  suggestions = SUGGESTIONS,
  placeholder = "Search components",
  className,
}: Autocomplete07Props) {
  const id = useId();
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const query = value.trim().toLowerCase();
  const results = query
    ? suggestions
        .filter((item) => item.name.toLowerCase().startsWith(query))
        .sort((a, b) => b.count - a.count)
        .slice(0, MAX_RESULTS)
    : [];
  const current = results[Math.min(active, results.length - 1)];
  const ghost =
    current && value.length > 0 && value === value.trimStart()
      ? current.name.slice(value.length)
      : "";

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setActive(0);
    setPicked(null);
  };

  const choose = (item: Suggestion) => {
    setValue(item.name);
    setPicked(item.name);
    setActive(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" && results.length > 0) {
      event.preventDefault();
      setActive((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length > 0) {
      event.preventDefault();
      setActive((index) => (index - 1 + results.length) % results.length);
    } else if (
      (event.key === "Tab" || event.key === "ArrowRight") &&
      ghost &&
      event.currentTarget.selectionStart === value.length
    ) {
      event.preventDefault();
      setValue(current.name);
      setActive(0);
    } else if (event.key === "Enter" && current && ghost !== "") {
      event.preventDefault();
      choose(current);
    } else if (event.key === "Escape") {
      setValue("");
      setPicked(null);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={cn(
          "mx-auto w-full max-w-sm overflow-hidden rounded-xl border bg-background",
          className,
        )}
      >
        <div className="flex items-center gap-2.5 bg-muted/50 px-3 py-2.5">
          <SearchIcon
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <div className="relative flex-1">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 flex items-center whitespace-pre text-sm"
            >
              <span className="invisible">{value}</span>
              <AnimatePresence mode="popLayout" initial={false}>
                {ghost && (
                  <motion.span
                    key={current.name}
                    className="text-muted-foreground/40"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {ghost}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <Input
              role="combobox"
              aria-label="Search components"
              aria-expanded={results.length > 0}
              aria-controls={`${id}-list`}
              aria-autocomplete="both"
              aria-activedescendant={
                current ? `${id}-${current.name}` : undefined
              }
              autoComplete="off"
              spellCheck={false}
              value={value}
              placeholder={placeholder}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              className="relative h-auto rounded-none border-0 bg-transparent px-0 py-0 text-sm text-foreground shadow-none focus-visible:border-0 focus-visible:ring-0 md:text-sm dark:bg-transparent"
            />
          </div>
        </div>

        <ul id={`${id}-list`} role="listbox" aria-label="Suggestions">
          {results.map((item, index) => {
            const isActive = index === Math.min(active, results.length - 1);
            return (
              <motion.li
                key={item.name}
                id={`${id}-${item.name}`}
                role="option"
                aria-selected={isActive}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SPRING}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(item)}
                className="relative flex cursor-pointer items-center gap-3 px-3 py-2 text-sm"
              >
                {isActive && (
                  <motion.span
                    layoutId={`${id}-highlight`}
                    transition={SPRING}
                    className="absolute inset-0 bg-muted"
                  />
                )}
                <span className="relative text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {item.name.slice(0, query.length)}
                  </span>
                  {item.name.slice(query.length)}
                </span>
                {picked === item.name && (
                  <span className="relative ml-auto text-sm text-muted-foreground">
                    Selected
                  </span>
                )}
              </motion.li>
            );
          })}
          {query && results.length === 0 && (
            <li className="px-3 py-2 text-sm text-muted-foreground">
              No components found
            </li>
          )}
        </ul>
      </div>
    </MotionConfig>
  );
}
