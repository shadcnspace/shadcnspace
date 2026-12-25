"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const PANEL = 224;
const spring = { stiffness: 90, damping: 22, mass: 1 } as const;

interface Day {
  label: string;
  place: string;
  plan: string;
}

interface Trip {
  kicker: string;
  title: string;
  image: string;
  days: [Day, Day];
}

const trips: Trip[] = [
  {
    kicker: "Trek",
    title: "Three days in the Alps",
    image: "https://images.shadcnspace.com/assets/gallery/destinations-1.webp",
    days: [
      {
        label: "Day 1",
        place: "Ridge walk",
        plan: "Climb to the lookout and camp above the clouds",
      },
      {
        label: "Day 2",
        place: "Valley loop",
        plan: "Cross the pass, then rest by the river",
      },
    ],
  },
];

interface LeafProps {
  angle: MotionValue<number>;
  shade: MotionValue<number>;
  depth: number;
  children: ReactNode;
  inner?: ReactNode;
}

/* One leaf of the brochure. It hangs from the bottom edge of the leaf above and swings on that edge. */
const Leaf = ({ angle, shade, depth, children, inner }: LeafProps) => (
  <motion.div
    className="absolute inset-x-0 top-full"
    style={{
      height: PANEL,
      rotateX: angle,
      z: depth,
      transformOrigin: "top",
      transformStyle: "preserve-3d",
    }}
  >
    <div
      className="absolute inset-0 overflow-hidden border border-border bg-card"
      style={{ backfaceVisibility: "hidden" }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-gray-950/50 to-transparent"
        style={{ opacity: shade }}
      />
    </div>
    <div
      className="absolute inset-0 border border-border bg-muted"
      style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
    />
    {inner}
  </motion.div>
);

const DayPanel = ({ day }: { day: Day }) => (
  <div className="flex size-full flex-col justify-between p-4">
    <span className="text-xs text-muted-foreground">{day.label}</span>
    <div className="flex flex-col gap-1">
      <span className="text-lg font-medium">{day.place}</span>
      <span className="text-sm text-muted-foreground">{day.plan}</span>
    </div>
  </div>
);

const Brochure = ({ trip }: { trip: Trip }) => {
  const reduce = useReducedMotion() ?? false;
  const area = useRef<HTMLDivElement>(null);
  const target = useMotionValue(0);
  const progress = useSpring(target, reduce ? { duration: 0 } : spring);
  const [open, setOpen] = useState(false);
  const lift = useSpring(
    1,
    reduce ? { duration: 0 } : { stiffness: 220, damping: 22 },
  );

  const fold = useTransform(progress, [0, 1], [-180, 0]);
  const foldBack = useTransform(progress, [0, 0.35, 1], [180, 180, 0]);
  const shade = useTransform(progress, [0, 0.6, 1], [0.8, 0.25, 0]);
  const height = useTransform(progress, [0, 1], [PANEL, PANEL * 3]);

  const set = (value: number) => {
    target.set(value);
    setOpen(value > 0.5);
  };

  /* Hovering opens the brochure. The top half of the cover works the fold with the cursor, so sliding down opens it and back up closes it. */
  const scrub = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = area.current?.getBoundingClientRect();
    if (!box) return;
    const reach = (event.clientY - box.top) / (PANEL * 0.5);
    set(Math.max(0, Math.min(1, reach)));
  };

  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    set(open ? 0 : 1);
  };

  return (
    <div
      ref={area}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${trip.title}, a folded brochure`}
      onPointerEnter={(event) =>
        event.pointerType === "mouse" && lift.set(1.05)
      }
      onPointerMove={scrub}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        lift.set(1);
        set(0);
      }}
      onClick={(event) => {
        if (
          event.nativeEvent instanceof PointerEvent &&
          event.nativeEvent.pointerType === "mouse"
        )
          return;
        set(open ? 0 : 1);
      }}
      onKeyDown={keys}
      onBlur={() => set(0)}
      className="relative w-full max-w-md cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring"
      style={{ height: PANEL * 3, perspective: 1100 }}
    >
      <motion.div
        className="absolute inset-x-0 top-0"
        style={{
          height,
          scale: lift,
          transformOrigin: "top",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="absolute inset-x-0 top-0 overflow-hidden rounded-t-2xl border border-border bg-card"
          style={{ height: PANEL }}
        >
          <img
            src={trip.image}
            alt=""
            draggable={false}
            className="absolute inset-0 size-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-gray-950/80 via-transparent to-transparent"
          />
          <span className="absolute inset-x-4 bottom-4 flex flex-col text-white">
            <span className="text-xs text-white/80">{trip.kicker}</span>
            <span className="text-lg font-medium">{trip.title}</span>
          </span>
        </div>

        <div
          className="absolute inset-x-0 top-0"
          style={{ height: PANEL, transformStyle: "preserve-3d" }}
        >
          <Leaf
            angle={fold}
            shade={shade}
            depth={-1}
            inner={
              <Leaf angle={foldBack} shade={shade} depth={1}>
                <DayPanel day={trip.days[1]} />
              </Leaf>
            }
          >
            <DayPanel day={trip.days[0]} />
          </Leaf>
        </div>
      </motion.div>
    </div>
  );
};

const FoldedBrochures = () => (
  <div className="max-w-7xl mx-auto xl:px-16 lg:px-8 px-4">
    <div className="flex justify-center">
      <Brochure trip={trips[0]} />
    </div>
    <p className="mt-6 text-center text-xs text-muted-foreground">
      Hover the brochure to unfold it, or slide the cursor down and up its cover
      to work the fold. On touch, tap.
    </p>
  </div>
);

export default FoldedBrochures;
