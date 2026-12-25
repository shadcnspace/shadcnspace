"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { Heart, House, Search, User, type LucideIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface IconPillTab {
  value: string;
  label: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  title: string;
  description: string;
}

export interface IconPillTabsProps {
  items?: IconPillTab[];
  defaultValue?: string;
}

const defaultItems: IconPillTab[] = [
  {
    value: "home",
    label: "Home",
    icon: House,
    image: "https://images.shadcnspace.com/assets/about/about-us-13-img-2.webp",
    alt: "Bright living room with soft furniture",
    title: "Explore rooms",
    description: "Fresh ideas for every corner of your home.",
  },
  {
    value: "search",
    label: "Search",
    icon: Search,
    image: "https://images.shadcnspace.com/assets/about/about-us-13-img-1.webp",
    alt: "Bedroom with framed line art above the bed",
    title: "Search by style",
    description: "Filter by colour, material or mood in a tap.",
  },
  {
    value: "saved",
    label: "Saved",
    icon: Heart,
    image: "https://images.shadcnspace.com/assets/about/about-us-13-img-3.webp",
    alt: "Yellow armchair beside a table with a vase",
    title: "Saved pieces",
    description: "Everything you loved, kept in one place.",
  },
  {
    value: "profile",
    label: "Profile",
    icon: User,
    image: "https://images.shadcnspace.com/assets/about/about-us-16-img-3.webp",
    alt: "Person stretching in a bright bedroom",
    title: "Your space",
    description: "Tune your taste and manage your boards.",
  },
];

const PAD = 8;

/* The icon grows a little as the glass bubble passes over it. */
const TabIcon = ({ icon: Icon, index, slot, x, active }: { icon: LucideIcon; index: number; slot: MotionValue<number>; x: MotionValue<number>; active: boolean }) => {
  const scale = useTransform([x, slot], ([position, width]: number[]) => 1 + 0.28 * Math.max(0, 1 - Math.abs(position - index * width) / Math.max(width, 1)));

  return (
    <motion.span className="relative flex" style={{ scale }}>
      <Icon aria-hidden="true" className={cn("size-5 transition-colors", active && "text-foreground")} strokeWidth={active ? 2.6 : 2} />
    </motion.span>
  );
};

const IconPillTabs = ({ items = defaultItems, defaultValue }: IconPillTabsProps) => {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(defaultValue ?? items[0].value);
  const [pressed, setPressed] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const slot = useMotionValue(0);
  const target = useMotionValue(0);
  const x = useSpring(target, { stiffness: 240, damping: 24, mass: 0.8 });
  const [slotWidth, setSlotWidth] = useState(0);
  const speed = useVelocity(x);
  const stretch = useTransform(speed, [-1800, 0, 1800], [1.4, 1, 1.4]);
  const squash = useTransform(speed, [-1800, 0, 1800], [0.86, 1, 0.86]);
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === active),
  );

  useEffect(() => {
    const element = wrap.current;
    if (!element) return;
    const measure = () => {
      const width = (element.getBoundingClientRect().width - PAD * 2) / items.length;
      slot.set(width);
      setSlotWidth(width);
      if (!pressed) target.set(activeIndex * slot.get());
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [items.length, activeIndex, pressed, slot, target]);

  const follow = (clientX: number) => {
    const element = wrap.current;
    if (!element) return;
    const left = element.getBoundingClientRect().left + PAD;
    const width = slot.get();
    const raw = clientX - left - width / 2;
    target.set(Math.min(Math.max(raw, 0), width * (items.length - 1)));
  };

  const down = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setPressed(true);
    follow(event.clientX);
  };

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pressed) follow(event.clientX);
  };

  const up = () => {
    if (!pressed) return;
    const index = Math.min(Math.max(Math.round(target.get() / Math.max(slot.get(), 1)), 0), items.length - 1);
    target.set(index * slot.get());
    setPressed(false);
    setActive(items[index].value);
  };

  return (
    <Tabs value={active} onValueChange={(value) => setActive(value as string)} className="w-full max-w-md items-center gap-6">
      <div ref={wrap} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="relative w-full max-w-sm touch-none rounded-full border border-border bg-muted select-none">
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 z-0 h-12"
          style={{ x, width: slotWidth || "calc((100% - 1rem) / 4)" }}
          animate={{ scale: pressed && !reduce ? 1.5 : 1 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 13 }}
        >
          <motion.span className="absolute inset-0" style={{ scaleX: reduce ? 1 : stretch, scaleY: reduce ? 1 : squash }}>
            <span className="absolute inset-0 overflow-hidden rounded-full border border-foreground/25 bg-background/70">
            </span>
          </motion.span>
        </motion.span>

        <TabsList className="relative z-10 grid h-auto! w-full grid-cols-4 gap-0 rounded-full border-0 bg-transparent p-2">
          {items.map(({ value, label, icon }, index) => (
            <TabsTrigger
              key={value}
              value={value}
              aria-label={label}
              className={cn(
                "relative h-12 w-full flex-none cursor-pointer rounded-full border-0 p-0 text-muted-foreground shadow-none!",
                "data-active:bg-transparent data-active:text-foreground dark:data-active:border-transparent dark:data-active:bg-transparent",
              )}
            >
              <TabIcon icon={icon} index={index} slot={slot} x={x} active={active === value} />
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {items.map(({ value, icon: Icon, image, alt, title, description }) => (
        <TabsContent key={value} value={value} className="w-full">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-border bg-muted"
          >
            <motion.img
              src={image}
              alt={alt}
              draggable={false}
              initial={reduce ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 size-full object-cover"
            />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-gray-950/70 p-3 text-white"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-base font-medium">{title}</span>
                <span className="text-sm text-white/80">{description}</span>
              </span>
            </motion.div>
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default IconPillTabs;
