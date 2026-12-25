"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Link as LinkIcon, Mail, Share2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "open" | "sending" | "done";
type ChannelId = "email" | "linkedin" | "x" | "whatsapp" | "link";

type ShareButtonProps = {
  url?: string;
  onShare?: (channel: ChannelId) => void;
};

type IconProps = { className?: string };

const XIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
    <path
      d="M9.26856 7.10322L14.2322 1.33334H13.0558L8.74608 6.34313L5.30373 1.33334H1.33337L6.53883 8.90913L1.33337 14.9596H2.5097L7.0611 9.66912L10.6963 14.9596H14.6667L9.26824 7.10322H9.26856ZM7.65746 8.97577L7.12998 8.22143L2.9335 2.21883H4.74027L8.12672 7.06319L8.6541 7.81754L13.0564 14.1144H11.2498L7.65746 8.97609V8.97577Z"
      fill="currentColor"
    />
  </svg>
);

const LinkedinIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
    <path
      d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
      fill="currentColor"
    />
  </svg>
);

const WhatsappIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
      fill="currentColor"
    />
  </svg>
);

type Channel = {
  id: ChannelId;
  label: string;
  aria: string;
  done: string;
  width: number;
  angle: number;
  icon: ComponentType<IconProps>;
  bubble: string;
  ink: string;
  tick: string;
  halo: string;
};

const CHANNELS: Channel[] = [
  {
    id: "email",
    label: "Email",
    aria: "Share by email",
    done: "Shared",
    width: 128,
    angle: -160,
    icon: Mail,
    bubble: "bg-amber-300 text-white hover:bg-amber-300",
    ink: "text-gray-950",
    tick: "bg-gray-950 text-amber-300",
    halo: "border-amber-300",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    aria: "Share on LinkedIn",
    done: "Shared",
    width: 128,
    angle: -125,
    icon: LinkedinIcon,
    bubble: "bg-blue-500 text-white hover:bg-blue-500",
    ink: "text-gray-950",
    tick: "bg-gray-950 text-blue-500",
    halo: "border-blue-500",
  },
  {
    id: "x",
    label: "X",
    aria: "Share on X",
    done: "Shared",
    width: 128,
    angle: -90,
    icon: XIcon,
    bubble: "bg-foreground text-background hover:bg-foreground",
    ink: "text-background",
    tick: "bg-background text-foreground",
    halo: "border-foreground",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    aria: "Share on WhatsApp",
    done: "Shared",
    width: 128,
    angle: -55,
    icon: WhatsappIcon,
    bubble: "bg-teal-400 text-white hover:bg-teal-400",
    ink: "text-gray-950",
    tick: "bg-gray-950 text-teal-400",
    halo: "border-teal-400",
  },
  {
    id: "link",
    label: "Copy link",
    aria: "Copy link",
    done: "Link copied",
    width: 156,
    angle: -20,
    icon: LinkIcon,
    bubble: "bg-orange-400 text-white hover:bg-orange-400",
    ink: "text-gray-950",
    tick: "bg-gray-950 text-orange-400",
    halo: "border-orange-400",
  },
];

const RADIUS = 88;

const POSITIONS = CHANNELS.map((c) => {
  const rad = (c.angle * Math.PI) / 180;
  return {
    x: Math.cos(rad) * RADIUS,
    y: Math.sin(rad) * RADIUS,
    ax: Math.cos(rad),
    ay: Math.sin(rad),
  };
});

const DOT_COLORS = [
  "bg-orange-400",
  "bg-amber-300",
  "bg-teal-400",
  "bg-blue-500",
  "bg-sky-400",
];

const PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  const distance = [58, 44, 52, 40][i % 4];
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    color: DOT_COLORS[i % DOT_COLORS.length],
  };
});

const ShareButton = ({ url, onShare }: ShareButtonProps) => {
  const [status, setStatus] = useState<Status>("idle");
  const [picked, setPicked] = useState<Channel | null>(null);
  const [doneKey, setDoneKey] = useState(0);
  const reduce = useReducedMotion();

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timersRef = useRef(new Set<ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (status !== "open") return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setStatus("idle");
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setStatus("idle");
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [status]);

  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
  };

  const handleTrigger = () => {
    if (status === "idle") setStatus("open");
    else if (status === "open") setStatus("idle");
  };

  const share = (channel: Channel) => {
    if (status !== "open") return;
    if (channel.id === "link") {
      navigator.clipboard
        ?.writeText(url ?? window.location.href)
        .catch(() => {});
    }
    onShare?.(channel.id);
    triggerRef.current?.focus();

    setPicked(channel);
    setStatus("sending");
    later(
      () => {
        setStatus("done");
        setDoneKey((k) => k + 1);
      },
      reduce ? 0 : 580,
    );
    later(
      () => {
        setStatus("idle");
        setPicked(null);
      },
      reduce ? 1500 : 2080,
    );
  };

  const isOpen = status === "open";
  const isDone = status === "done" && picked !== null;
  const fanVisible = status === "open" || status === "sending";
  const width =
    status === "idle" ? 120 : status === "done" && picked ? picked.width : 48;

  const ariaLabel = {
    idle: "Share",
    open: "Close share options",
    sending: "Sharing",
    done: picked?.done ?? "Shared",
  }[status];

  const announcement = isDone
    ? picked.done === "Shared"
      ? `Shared on ${picked.label}`
      : picked.done
    : "";

  return (
    <div
      ref={wrapRef}
      className="relative grid h-36 w-52 items-end justify-items-center"
    >
      <motion.div
        className="relative z-10 h-12"
        initial={false}
        animate={{
          width,
          scaleX: isDone && !reduce ? [1, 1.08, 0.97, 1] : 1,
          scaleY: isDone && !reduce ? [1, 0.9, 1.05, 1] : 1,
        }}
        transition={{
          width: reduce
            ? { duration: 0 }
            : { type: "spring", stiffness: 320, damping: 18 },
          duration: 0.42,
          ease: "easeOut",
        }}
      >
        {!reduce && isDone && (
          <motion.span
            key={`halo-${doneKey}`}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2",
              picked.halo,
            )}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0, scaleX: 1.15, scaleY: 1.7 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          />
        )}

        <Button
          ref={triggerRef}
          onClick={handleTrigger}
          aria-label={ariaLabel}
          aria-expanded={isOpen}
          aria-busy={status === "sending"}
          className={cn(
            "relative isolate h-full w-full hover:cursor-pointer overflow-hidden rounded-full bg-gray-950 text-background duration-300 dark:text-foreground hover:bg-gray-950 dark:border-border",
            status === "sending" && "cursor-progress",
            isDone && ["dark:border-transparent", picked.ink],
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-300 motion-reduce:transition-none",
              picked?.bubble,
              isDone ? "opacity-100" : "opacity-0",
            )}
          />

          <span
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center place-content-center"
          >
            <span
              className={cn(
                "col-start-1 row-start-1 inline-flex items-center gap-2 transition-all duration-300 ease-in-out motion-reduce:transition-none",
                status === "idle"
                  ? "scale-100 opacity-100 blur-none"
                  : "scale-90 opacity-0 blur-md",
              )}
            >
              <Share2 className="transition-transform duration-300 group-hover/button:-rotate-12 motion-reduce:transition-none" />
              Share
            </span>

            <span
              className={cn(
                "col-start-1 row-start-1 grid transition-all duration-300 ease-in-out motion-reduce:transition-none",
                isOpen
                  ? "rotate-0 scale-100 opacity-100 blur-none"
                  : "-rotate-90 scale-90 opacity-0 blur-md",
              )}
            >
              <X className="size-4.5" />
            </span>

            <span
              className={cn(
                "col-start-1 row-start-1 inline-flex items-center gap-2 transition-all duration-300 ease-in-out motion-reduce:transition-none",
                isDone
                  ? "scale-100 opacity-100 blur-none"
                  : "scale-90 opacity-0 blur-md",
              )}
            >
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full",
                  picked?.tick,
                )}
              >
                <Check className="size-3" strokeWidth={3.5} />
              </span>
              {picked?.done}
            </span>
          </span>
        </Button>
      </motion.div>

      <AnimatePresence>
        {fanVisible &&
          CHANNELS.map((channel, i) => {
            const pos = POSITIONS[i];
            const isPicked = picked?.id === channel.id;
            const Icon = channel.icon;

            let animate;
            if (status === "sending" && isPicked) {
              animate = reduce
                ? { x: pos.x, y: pos.y, scale: 1, opacity: 0 }
                : {
                    x: [pos.x, pos.x, pos.x * 0.45, 0],
                    y: [pos.y, pos.y, pos.y * 0.45 - 18, 0],
                    scale: [1, 1.2, 0.8, 0.45],
                    opacity: [1, 1, 1, 0],
                  };
            } else if (status === "sending") {
              animate = { x: pos.x, y: pos.y, scale: 0.4, opacity: 0 };
            } else {
              animate = { x: pos.x, y: pos.y, scale: 1, opacity: 1 };
            }

            return (
              <motion.div
                key={channel.id}
                className={cn(
                  "group/opt absolute bottom-0.5 left-1/2 -ml-5.5 size-11 hover:z-20 focus-within:z-20",
                  !isOpen && "pointer-events-none",
                )}
                initial={
                  reduce
                    ? { x: pos.x, y: pos.y, scale: 1, opacity: 0 }
                    : { x: 0, y: 0, scale: 0.4, opacity: 0 }
                }
                animate={animate}
                exit={
                  reduce
                    ? { opacity: 0, transition: { duration: 0.1 } }
                    : {
                        x: 0,
                        y: 0,
                        scale: 0.4,
                        opacity: 0,
                        transition: {
                          duration: 0.22,
                          delay: (CHANNELS.length - 1 - i) * 0.025,
                          ease: "easeIn",
                        },
                      }
                }
                transition={
                  reduce
                    ? { duration: 0.12 }
                    : status === "sending" && isPicked
                      ? {
                          duration: 0.58,
                          times: [0, 0.2, 0.6, 1],
                          ease: [0.5, 0, 0.75, 0],
                        }
                      : status === "sending"
                        ? { duration: 0.18, ease: "easeIn" }
                        : {
                            type: "spring",
                            stiffness: 420,
                            damping: 20,
                            delay: i * 0.04,
                          }
                }
              >
                <Button
                  onClick={() => share(channel)}
                  aria-label={channel.aria}
                  className={cn(
                    "size-11 hover:cursor-pointer rounded-full border-0 duration-200 hover:scale-110 focus-visible:scale-110 motion-reduce:transition-none",
                    channel.bubble,
                  )}
                >
                  <Icon
                    className={channel.id === "x" ? undefined : "size-4.5"}
                  />
                </Button>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute z-10 scale-90 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-xs font-medium text-background opacity-0 transition-all group-focus-within/opt:scale-100 group-focus-within/opt:opacity-100 group-hover/opt:scale-100 group-hover/opt:opacity-100 motion-reduce:transition-none"
                  style={{
                    left: `calc(50% + ${pos.ax * 30}px)`,
                    top: `calc(50% + ${pos.ay * 30}px)`,
                    translate: `${-50 + pos.ax * 50}% ${-50 + pos.ay * 50}%`,
                  }}
                >
                  {channel.label}
                </span>
              </motion.div>
            );
          })}
      </AnimatePresence>

      {!reduce && isDone && (
        <span
          key={`burst-${doneKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 z-20"
        >
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className={cn(
                "absolute -left-1 -top-1 size-2 rounded-full",
                p.color,
              )}
              animate={{
                x: [0, p.x * 1.05, p.x * 1.35],
                y: [0, p.y * 0.75, p.y],
                opacity: [1, 1, 0],
                scale: [0.4, 1, 0.5],
              }}
              transition={{
                duration: 0.68,
                times: [0, 0.55, 1],
                ease: [0.2, 0.8, 0.3, 1],
              }}
            />
          ))}
        </span>
      )}

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
};

export default ShareButton;
