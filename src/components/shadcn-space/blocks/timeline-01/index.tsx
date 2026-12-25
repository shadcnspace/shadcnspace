"use client";

import { useEffect, useRef } from "react";
import { MotionConfig, motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Milestone = {
  month: string;
  day: string;
  year: string;
  title: string;
  description: string;
  photos?: { src: string; alt: string }[];
  tags?: string[];
  person?: { image: string; initials: string };
};

const milestones: Milestone[] = [
  {
    month: "Nov",
    day: "18",
    year: "2026",
    title: "Refreshed our workspace",
    description: "Quieter corners, more greenery and room to sketch ideas together.",
    photos: [
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-1.jpg", alt: "Dark sofa below framed art" },
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-2.jpg", alt: "Leafy plants beside a white armchair" },
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-3.jpg", alt: "Yellow armchair in a bright room" },
    ],
  },
  {
    month: "Oct",
    day: "07",
    year: "2026",
    title: "Crossed 25,000 installs",
    description: "Developers now pull our blocks into new projects every few minutes.",
    tags: ["180 blocks", "99.9% uptime"],
  },
  {
    month: "Aug",
    day: "24",
    year: "2026",
    title: "Hosted our first hack week",
    description: "Five days, fourteen experiments and three ideas that made the roadmap.",
  },
  {
    month: "Jul",
    day: "02",
    year: "2026",
    title: "Welcomed our engineering lead",
    description: "Albert Flores, Head of Engineering",
    person: { image: "https://images.shadcnspace.com/assets/profiles/albert.webp", initials: "AF" },
  },
  {
    month: "May",
    day: "19",
    year: "2026",
    title: "Opened our first meetup",
    description: "Sixty builders joined us for demos, pizza and honest feedback.",
    photos: [
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-2.jpg", alt: "Leafy plants beside a white armchair" },
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-1.jpg", alt: "Dark sofa below framed art" },
    ],
  },
  {
    month: "Mar",
    day: "11",
    year: "2026",
    title: "Shipped the animated blocks",
    description: "A new collection of motion-first sections, ready to copy into any project.",
    tags: ["40 blocks", "Motion ready", "Dark mode"],
  },
  {
    month: "Jan",
    day: "29",
    year: "2026",
    title: "Brought on our design lead",
    description: "Wade Warren, Head of Design",
    person: { image: "https://images.shadcnspace.com/assets/profiles/albert.webp", initials: "WW" },
  },
  {
    month: "Nov",
    day: "03",
    year: "2025",
    title: "Reached 10,000 stars",
    description: "The community kept us honest, and the issue tracker kept us busy.",
    tags: ["10k stars", "300 contributors"],
  },
  {
    month: "Aug",
    day: "15",
    year: "2025",
    title: "Launched the first release",
    description: "Twenty blocks, one CLI command and a lot of late nights.",
    photos: [
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-3.jpg", alt: "Yellow armchair in a bright room" },
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-1.jpg", alt: "Dark sofa below framed art" },
      { src: "https://images.shadcnspace.com/assets/about/about-4-img-2.jpg", alt: "Leafy plants beside a white armchair" },
    ],
  },
];

const spring = { type: "spring", stiffness: 120, damping: 20 } as const;

function TimelineItem({ milestone, index }: { milestone: Milestone; index: number }) {
  const dotRef = useRef<HTMLSpanElement>(null);
  // The huge top margin keeps a dot lit after it has scrolled past the top
  const reached = useInView(dotRef, { margin: "100000px 0px -20% 0px" });
  const isLeft = index % 2 === 0;
  const { month, day, year, title, description, photos, tags, person } = milestone;

  return (
    <li className="relative grid grid-cols-[1.5rem_1fr] items-center gap-x-3 md:grid-cols-[1fr_5.5rem_1fr] md:gap-x-0 md:py-3">
      <span
        ref={dotRef}
        aria-hidden
        className="col-start-1 row-start-1 flex justify-center md:col-start-2"
      >
        <motion.span
          animate={{ scale: reached ? 1.25 : 1 }}
          transition={spring}
          className={cn(
            "size-2.5 rounded-full border-2 bg-background transition-colors duration-300",
            reached ? "border-primary" : "border-muted-foreground/40",
          )}
        />
      </span>

      <motion.article
        initial={{ opacity: 0, x: isLeft ? -64 : 64, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={spring}
        className={cn(
          "col-start-2 row-start-1 flex overflow-hidden rounded-2xl border bg-card text-card-foreground transition-[border-color,box-shadow] duration-300",
          isLeft ? "md:col-start-1" : "md:col-start-3",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 p-4">
          {person && (
            <Avatar className="size-10">
              <AvatarImage src={person.image} alt="" />
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
          )}
          <div className="min-w-0">
            <h3 className="text-sm font-medium">{title}</h3>
            <p className={cn("text-muted-foreground", person ? "text-xs" : "mt-1 text-sm")}>
              {description}
            </p>

            {photos && (
              <ul className="mt-3 flex gap-1.5">
                {photos.map((photo, i) => (
                  <motion.li
                    key={photo.src}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ ...spring, delay: 0.2 + i * 0.1 }}
                    className="size-12 overflow-hidden rounded-lg bg-muted"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="size-full object-cover transition-transform duration-300 hover:scale-110 motion-reduce:transition-none"
                    />
                  </motion.li>
                ))}
              </ul>
            )}

            {tags && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {tags.map((tag, i) => (
                  <motion.li
                    key={tag}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ ...spring, delay: 0.2 + i * 0.1 }}
                  >
                    <Badge variant="outline">{tag}</Badge>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <time
          dateTime={new Date(`${month} ${day}, ${year} UTC`).toISOString().slice(0, 10)}
          className="flex w-20 shrink-0 flex-col items-center justify-center border-l py-2"
        >
          <span className="text-xs text-muted-foreground">{month}</span>
          <span className="text-xl font-semibold leading-tight">{day}</span>
          <span className="text-xs text-muted-foreground">{year}</span>
        </time>
      </motion.article>
    </li>
  );
}

export default function Timeline01() {
  const listRef = useRef<HTMLDivElement>(null);
  // Progress runs from 0 to 1 while the list scrolls through 80% of the screen height.
  // When the list already starts on screen, 0 is the very top of the page.
  const { scrollY } = useScroll();
  const range = useRef({ start: 0, end: 1 });
  const scrollYProgress = useTransform(scrollY, (y) => {
    const { start, end } = range.current;
    return Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
  });
  useEffect(() => {
    const measure = () => {
      const el = listRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const vh = window.innerHeight;
      range.current = {
        start: Math.max(0, top - vh * 0.8),
        end: top + el.offsetHeight - vh * 0.8,
      };
      scrollY.set(scrollY.get() + 0.001);
    };
    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    if (listRef.current) observer.observe(listRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [scrollY]);
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  // The travelling dot rides the tip of the filled line
  const dotTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <MotionConfig reducedMotion="user">
      <section className="overflow-hidden bg-background py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="text-center"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              How far we&apos;ve come
            </h2>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              The spaces, numbers and people behind our year
            </p>
          </motion.div>

          <div ref={listRef} className="relative mt-16">
            <span aria-hidden className="absolute inset-y-0 left-3 w-px -translate-x-1/2 bg-border md:left-1/2">
              <motion.span
                style={{ scaleY: progress }}
                className="block size-full origin-top bg-primary motion-reduce:transform-none!"
              />
            </span>

            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-3 z-10 w-0 md:left-1/2">
              <motion.span
                style={{ top: dotTop }}
                className="absolute left-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-2 ring-4 ring-chart-2/25 motion-reduce:hidden"
              />
            </span>

            <ol className="flex flex-col gap-4 md:gap-0">
              {milestones.map((milestone, i) => (
                <TimelineItem key={milestone.title} milestone={milestone} index={i} />
              ))}
            </ol>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
