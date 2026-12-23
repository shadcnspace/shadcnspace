"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  Reorder,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  Bug,
  GripVertical,
  Palette,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { cn } from "@/lib/utils";

export interface PriorityItem {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export interface MagneticRowProps {
  item: PriorityItem;
  rank: number;
  /** The id being dragged right now, so the other rows can step back. */
  draggingId: string | null;
  onDragChange: (id: string | null) => void;
  onMove: (id: string, offset: -1 | 1) => void;
  /** Makes the grip dots bob until the list has been used once. */
  hint?: boolean;
}

/* The rank number rolls like an odometer: up when the row climbs, down when it drops. */
const Odometer = ({ value }: { value: number }) => {
  const reduce = useReducedMotion() ?? false;
  const previous = useRef(value);
  const direction = value < previous.current ? 1 : -1;

  useEffect(() => {
    previous.current = value;
  }, [value]);

  return (
    <span className="relative inline-flex h-6 w-5 justify-center overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.span
          key={value}
          custom={direction}
          variants={{
            enter: (dir: number) => ({
              y: reduce ? 0 : `${dir * 100}%`,
              opacity: 0,
            }),
            center: { y: 0, opacity: 1 },
            exit: (dir: number) => ({
              y: reduce ? 0 : `${dir * -100}%`,
              opacity: 0,
            }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          className="absolute text-sm font-semibold"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const MagneticRow = ({
  item,
  rank,
  draggingId,
  onDragChange,
  onMove,
  hint = false,
}: MagneticRowProps) => {
  const reduce = useReducedMotion() ?? false;
  const [entered, setEntered] = useState(false);
  const controls = useDragControls();

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 900);
    return () => window.clearTimeout(timer);
  }, []);
  const y = useMotionValue(0);
  const speed = useVelocity(y);
  /* The row leans into the movement, like something held by the handle. */
  const lean = useTransform(speed, [-1800, 0, 1800], [-3.5, 0, 3.5], {
    clamp: true,
  });
  const Icon = item.icon;
  const dragging = draggingId === item.id;
  const others = draggingId !== null && !dragging;

  const keys = (event: KeyboardEvent<HTMLElement>) => {
    if (!event.altKey || (event.key !== "ArrowUp" && event.key !== "ArrowDown"))
      return;
    event.preventDefault();
    onMove(item.id, event.key === "ArrowUp" ? -1 : 1);
  };

  return (
    <Reorder.Item
      as="div"
      role="listitem"
      value={item}
      dragListener={false}
      dragControls={controls}
      onDragStart={() => onDragChange(item.id)}
      onDragEnd={() => onDragChange(null)}
      onKeyDown={keys}
      tabIndex={0}
      aria-roledescription="sortable item"
      aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"
      aria-label={`${item.title}, position ${rank}`}
      style={{ y, rotate: reduce ? 0 : lean }}
      initial={reduce ? false : { opacity: 0, scale: 0.92 }}
      animate={
        reduce
          ? undefined
          : {
              scale: dragging ? 1.03 : others ? 0.98 : 1,
              opacity: others ? 0.8 : 1,
            }
      }
      transition={{
        type: "spring",
        stiffness: 520,
        damping: 24,
        delay: entered ? 0 : (rank - 1) * 0.09,
      }}
      className={cn(
        "relative rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-ring",
        dragging && "z-10",
      )}
    >
      <Item
        variant="outline"
        className={cn(
          "cursor-default flex-nowrap gap-3 rounded-xl bg-card transition-colors duration-200",
          dragging ? "border-foreground/30" : "hover:border-foreground/20",
        )}
      >
        <ItemActions>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onPointerDown={(event) => controls.start(event)}
            className="flex size-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:cursor-grabbing"
          >
            <motion.span
              className="flex"
              animate={hint && !reduce ? { y: [0, -3, 0, 2, 0] } : { y: 0 }}
              transition={
                hint
                  ? {
                      duration: 1.4,
                      repeat: Infinity,
                      repeatDelay: 2.6,
                      delay: rank * 0.25,
                    }
                  : { duration: 0.2 }
              }
            >
              <GripVertical className="size-4" />
            </motion.span>
          </button>
          <span
            className={cn(
              "flex w-6 shrink-0 justify-center",
              rank === 1 && "text-orange-400",
            )}
          >
            <Odometer value={rank} />
          </span>
        </ItemActions>
        <ItemMedia className="size-9 rounded-lg border border-border bg-muted translate-y-0! self-center!">
          <Icon aria-hidden="true" className="size-4" />
        </ItemMedia>
        <ItemContent className="min-w-0 gap-0">
          <ItemTitle className="font-semibold">{item.title}</ItemTitle>
          <ItemDescription className="line-clamp-1 text-xs">
            {item.subtitle}
          </ItemDescription>
        </ItemContent>
      </Item>
    </Reorder.Item>
  );
};

const initial: PriorityItem[] = [
  {
    id: "launch",
    title: "Launch the new pricing page",
    subtitle: "Needed before the campaign starts",
    icon: Rocket,
  },
  {
    id: "brand",
    title: "Refresh the brand palette",
    subtitle: "Colour, type and the logo set",
    icon: Palette,
  },
  {
    id: "bugs",
    title: "Fix checkout bugs",
    subtitle: "Three reports from this week",
    icon: Bug,
  },
  {
    id: "motion",
    title: "Add motion to onboarding",
    subtitle: "Small details, big first impression",
    icon: Sparkles,
  },
];

const MagneticReorder = () => {
  const [items, setItems] = useState(initial);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [used, setUsed] = useState(false);

  const move = (id: string, offset: -1 | 1) => {
    setItems((list) => {
      const from = list.findIndex((item) => item.id === id);
      const to = from + offset;
      if (from < 0 || to < 0 || to >= list.length) return list;
      const next = [...list];
      [next[from], next[to]] = [next[to], next[from]];
      setNote(
        `${list[from].title} moved to position ${to + 1} of ${list.length}`,
      );
      return next;
    });
  };

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Reorder.Group
        as="div"
        role="list"
        axis="y"
        values={items}
        onReorder={setItems}
        aria-label="Priorities, drag to reorder"
        className="flex w-full flex-col gap-2"
      >
        {items.map((item, index) => (
          <MagneticRow
            key={item.id}
            item={item}
            rank={index + 1}
            draggingId={draggingId}
            onDragChange={(id) => {
              setDraggingId(id);
              if (id) setUsed(true);
            }}
            onMove={(id, offset) => {
              setUsed(true);
              move(id, offset);
            }}
            hint={!used}
          />
        ))}
      </Reorder.Group>
      <p
        aria-live="polite"
        className="text-center text-xs text-muted-foreground"
      >
        {note ||
          "Drag the handle, or focus a row and press Alt with the up or down arrow."}
      </p>
    </div>
  );
};

export default MagneticReorder;
