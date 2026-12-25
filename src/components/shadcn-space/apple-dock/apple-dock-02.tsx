"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  BarChart3Icon,
  HomeIcon,
  LayersIcon,
  MessageSquareIcon,
  SettingsIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SIZE = 40;
const MAGNIFIED = 60;
const DISTANCE = 120;

type Item = { label: string; icon: LucideIcon };

const items: Item[] = [
  { label: "Home", icon: HomeIcon },
  { label: "Projects", icon: LayersIcon },
  { label: "Analytics", icon: BarChart3Icon },
  { label: "Messages", icon: MessageSquareIcon },
  { label: "Settings", icon: SettingsIcon },
];

function SideDockItem({
  item,
  mouseY,
  active,
  onSelect,
}: {
  item: Item;
  mouseY: MotionValue<number>;
  active: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const distance = useTransform(mouseY, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return value - bounds.y - bounds.height / 2;
  });
  const target = useTransform(distance, [-DISTANCE, 0, DISTANCE], [SIZE, reduce ? SIZE : MAGNIFIED, SIZE]);
  const size = useSpring(target, { mass: 0.1, stiffness: 160, damping: 12 });

  return (
    <div className="group relative flex items-center">
      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        onClick={onSelect}
        aria-label={item.label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "focus-visible:ring-ring/50 flex cursor-pointer items-center justify-center rounded-xl outline-none transition-colors focus-visible:ring-3",
          active ? "bg-blue-500 text-white" : "bg-muted text-muted-foreground hover:text-foreground",
        )}
      >
        <item.icon className="size-1/2" />
      </motion.button>
      <span className="bg-foreground text-background pointer-events-none absolute left-full ml-3 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
        {item.label}
      </span>
    </div>
  );
}

export default function AppleDock02() {
  const mouseY = useMotionValue(Infinity);
  const [active, setActive] = useState("Analytics");

  return (
    <div className="flex h-96 w-full max-w-md items-center gap-6">
      <nav
        aria-label="Main"
        onMouseMove={(event) => mouseY.set(event.clientY)}
        onMouseLeave={() => mouseY.set(Infinity)}
        className="bg-background/60 flex w-20 flex-col items-start gap-2 rounded-2xl border border-border py-2.5 pl-2.5 backdrop-blur-md"
      >
        {items.map((item) => (
          <SideDockItem
            key={item.label}
            item={item}
            mouseY={mouseY}
            active={active === item.label}
            onSelect={() => setActive(item.label)}
          />
        ))}
      </nav>
      <div className="flex flex-1 flex-col gap-1">
        <p className="text-foreground text-lg font-semibold">{active}</p>
        <p className="text-muted-foreground text-sm">Hover the dock to magnify icons along the vertical axis.</p>
      </div>
    </div>
  );
}
