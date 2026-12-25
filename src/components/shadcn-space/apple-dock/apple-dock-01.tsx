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
  CalendarIcon,
  CameraIcon,
  FolderIcon,
  MailIcon,
  MusicIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SIZE = 44;
const MAGNIFIED = 68;
const DISTANCE = 130;

type App = { label: string; icon: LucideIcon; tint: string };

const apps: App[] = [
  { label: "Finder", icon: FolderIcon, tint: "bg-blue-500/10 text-blue-500" },
  { label: "Mail", icon: MailIcon, tint: "bg-sky-400/10 text-sky-400" },
  { label: "Calendar", icon: CalendarIcon, tint: "bg-orange-400/10 text-orange-400" },
  { label: "Music", icon: MusicIcon, tint: "bg-amber-300/15 text-amber-300" },
  { label: "Camera", icon: CameraIcon, tint: "bg-teal-400/10 text-teal-400" },
];

function DockItem({
  app,
  mouseX,
  running,
  onToggle,
}: {
  app: App;
  mouseX: MotionValue<number>;
  running: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return value - bounds.x - bounds.width / 2;
  });
  const target = useTransform(distance, [-DISTANCE, 0, DISTANCE], [SIZE, reduce ? SIZE : MAGNIFIED, SIZE]);
  const size = useSpring(target, { mass: 0.1, stiffness: 160, damping: 12 });

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-foreground text-background pointer-events-none absolute -top-9 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap"
        >
          {app.label}
        </motion.span>
      )}
      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        onClick={onToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`${app.label}${running ? ", open" : ""}`}
        aria-pressed={running}
        className={cn(
          "focus-visible:ring-ring/50 flex cursor-pointer items-center justify-center rounded-2xl outline-none focus-visible:ring-3",
          app.tint,
        )}
      >
        <app.icon className="size-1/2" />
      </motion.button>
      <span
        className={cn(
          "bg-foreground mt-1 size-1 rounded-full transition-opacity",
          running ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

export default function AppleDock01() {
  const mouseX = useMotionValue(Infinity);
  const [running, setRunning] = useState<string[]>(["Finder", "Mail"]);

  const toggle = (label: string) =>
    setRunning((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );

  return (
    <div className="flex flex-col items-center gap-3 pt-10">
      <div
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="bg-background/60 flex h-20 items-end gap-2 rounded-2xl border border-border px-2.5 pb-1 backdrop-blur-md"
      >
        {apps.map((app) => (
          <DockItem
            key={app.label}
            app={app}
            mouseX={mouseX}
            running={running.includes(app.label)}
            onToggle={() => toggle(app.label)}
          />
        ))}
      </div>
      <p className="text-muted-foreground text-xs">Click an app to open or close it.</p>
    </div>
  );
}
