"use client";

import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type IconBadgeProps = {
  icon: LucideIcon;
  className?: string;
};

// Round badge with an icon that swings from its base, rests, and rings again
const IconBadge = ({ icon: Icon, className }: IconBadgeProps) => (
  <span
    aria-hidden="true"
    className={cn(
      "flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-300 text-neutral-950 transition-colors",
      className,
    )}
  >
    <motion.span
      animate={{ rotate: [0, -20, 16, -12, 8, -4, 0] }}
      transition={{ duration: 1, repeat: Infinity, repeatDelay: 2.5 }}
      className="flex origin-bottom"
    >
      <Icon className="size-4" />
    </motion.span>
  </span>
);

export default IconBadge;
