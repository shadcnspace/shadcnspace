"use client";

import { Fragment, useRef, useState } from "react";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  GlobeIcon,
  CodeIcon,
  MailIcon,
  MessageCircleIcon,
  TerminalIcon,
  Trash2Icon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SIZE = 44;
const MAGNIFIED = 66;
const DISTANCE = 130;

type App = { label: string; icon: LucideIcon; tint: string; badge?: number; group: "apps" | "system" };

const apps: App[] = [
  { label: "Browser", icon: GlobeIcon, tint: "bg-blue-500/10 text-blue-500", group: "apps" },
  { label: "Mail", icon: MailIcon, tint: "bg-sky-400/10 text-sky-400", badge: 12, group: "apps" },
  { label: "Chat", icon: MessageCircleIcon, tint: "bg-teal-400/10 text-teal-400", badge: 3, group: "apps" },
  { label: "Editor", icon: CodeIcon, tint: "bg-orange-400/10 text-orange-400", group: "apps" },
  { label: "Terminal", icon: TerminalIcon, tint: "bg-muted text-foreground", group: "apps" },
  { label: "Trash", icon: Trash2Icon, tint: "bg-muted text-muted-foreground", group: "system" },
];

function LaunchItem({
  app,
  mouseX,
  badge,
  onLaunch,
}: {
  app: App;
  mouseX: MotionValue<number>;
  badge?: number;
  onLaunch: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const controls = useAnimationControls();

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return value - bounds.x - bounds.width / 2;
  });
  const target = useTransform(distance, [-DISTANCE, 0, DISTANCE], [SIZE, reduce ? SIZE : MAGNIFIED, SIZE]);
  const size = useSpring(target, { mass: 0.1, stiffness: 160, damping: 12 });

  const launch = () => {
    onLaunch();
    if (!reduce) {
      controls.start({ y: [0, -18, 0, -8, 0], transition: { duration: 0.7, ease: "easeOut" } });
    }
  };

  return (
    <motion.div animate={controls} className="relative">
      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        onClick={launch}
        aria-label={badge ? `${app.label}, ${badge} new` : app.label}
        className={cn(
          "focus-visible:ring-ring/50 flex cursor-pointer items-center justify-center rounded-2xl outline-none focus-visible:ring-3",
          app.tint,
        )}
      >
        <app.icon className="size-1/2" />
      </motion.button>
      {badge ? (
        <span className="border-background absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 bg-orange-400 px-1 text-xs font-semibold text-white tabular-nums">
          {badge > 9 ? "9+" : badge}
        </span>
      ) : null}
    </motion.div>
  );
}

export default function AppleDock03() {
  const mouseX = useMotionValue(Infinity);
  const [badges, setBadges] = useState<Record<string, number>>(
    Object.fromEntries(apps.filter((app) => app.badge).map((app) => [app.label, app.badge as number])),
  );
  const [last, setLast] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-3 pt-8">
      <div
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="bg-background/60 flex h-18 items-end gap-2 rounded-2xl border border-border px-2.5 pb-2 backdrop-blur-md"
      >
        {apps.map((app, index) => (
          <Fragment key={app.label}>
            {index > 0 && apps[index - 1].group !== app.group && (
              <span aria-hidden className="bg-border mx-1 h-10 w-px self-center" />
            )}
            <LaunchItem
              app={app}
              mouseX={mouseX}
              badge={badges[app.label]}
              onLaunch={() => {
                setLast(app.label);
                setBadges((current) => ({ ...current, [app.label]: 0 }));
              }}
            />
          </Fragment>
        ))}
      </div>
      <p className="text-muted-foreground h-4 text-xs" aria-live="polite">
        {last ? `Opened ${last}` : "Click an app to launch it."}
      </p>
    </div>
  );
}
