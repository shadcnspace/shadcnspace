"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  type Variants,
} from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";
import { Check, Copy, Plus } from "lucide-react";

const COPIED_RESET_MS = 1800;

interface EmptyStateAction {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
}

interface EmptyStateProps {
  title?: string;
  description?: string;
  inviteLink?: string;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

const EmptyStateIllustration = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
    className="size-30 shrink-0 text-foreground"
  >
    <path

      fill="currentColor"
    />
    <path

      fill="currentColor"
    />
    <path
      d="M56.0619 83.5142C56.3683 83.482 56.6244 83.4779 56.9192 83.5758C57.3057 83.7012 57.6244 83.9783 57.8016 84.3439C58.3263 85.4004 57.7195 86.5254 56.7197 87.0187C55.7825 87.2719 54.9339 86.6648 54.8183 85.7074C54.7181 84.8765 54.934 84.331 55.4221 83.6906C55.6331 83.6162 55.845 83.5682 56.0619 83.5142Z"
      fill="currentColor"
    />
    <path
      d="M56.3199 74.3144C58.5849 74.2394 58.6353 77.2576 56.6536 77.8635C54.6843 78.0756 54.4499 75.7974 55.5497 74.475L56.3199 74.3144Z"
      fill="currentColor"
    />
    <path
      d="M56.2872 90.9557C57.0592 90.9797 57.671 91.2978 57.897 92.0807C58.0394 92.5816 57.9806 93.1189 57.7332 93.5777C57.4285 94.1314 57.0284 94.3728 56.4408 94.5281C54.8651 94.633 54.3516 92.659 55.1503 91.558C55.5162 91.0541 55.7181 91.0523 56.2872 90.9557Z"
      fill="currentColor"
    />
    <path

      fill="currentColor"
    />
    <path
      d="M101.078 13.8409C102.053 13.8024 102.378 14.107 102.68 14.9933C102.665 15.0547 102.65 15.116 102.633 15.177C102.55 15.4845 102.472 15.6306 102.277 15.8845C101.83 16.4588 101.333 17.0005 100.843 17.5407C99.4922 19.0334 98.1885 20.5745 96.8098 22.0415C96.6692 22.1913 96.4506 22.3248 96.2737 22.429C96.0516 22.4644 95.8307 22.4771 95.6163 22.399C95.253 22.2665 94.9049 21.9951 94.7532 21.6314C94.6436 21.3682 94.6571 21.0824 94.7626 20.8205C94.9776 20.2862 99.9194 14.7459 100.566 14.16C100.723 14.0177 100.885 13.9264 101.078 13.8409Z"
      fill="currentColor"
    />
    <path
      d="M104.546 26.5086C105.772 26.4727 109.043 26.1027 108.747 27.9449C108.668 28.4393 108.46 28.6653 108.079 28.9544C107.484 29.088 106.126 29.0137 105.46 29.0133C104.32 29.0126 103.558 29.0615 102.437 29.2349C101.725 29.3069 100.981 29.5285 100.293 29.6605C99.4467 29.8612 98.6774 29.5554 98.5907 28.6008C98.4741 27.3204 99.909 27.1594 100.832 26.9646C102.066 26.7042 103.294 26.5895 104.546 26.5086Z"
      fill="currentColor"
    />
    <path
      d="M92.4021 8.61638C93.2956 8.50406 94.2495 9.1483 93.9156 10.062C93.3788 11.5296 92.6411 12.8793 92.3113 14.4342C92.1232 15.323 92.0658 16.2373 91.8255 17.1062C91.7218 17.4799 91.4007 17.6839 91.0691 17.837C90.6185 17.8851 89.7472 17.7941 89.5949 17.2106C89.1812 15.6258 90.8939 9.18462 92.4021 8.61638Z"
      fill="currentColor"
    />
  </svg>
);

const EmptyState = ({
  title = "Bring your team on board",
  description = "Invite owners, editors, and reviewers by email or share a secure link collaboration starts the moment they join.",
  inviteLink = "https://app.shadcnspace.com/invite/2f9a7c1e",
  primaryAction = {
    label: "Invite member",
    icon: <Plus className="size-4" />,
  },
  secondaryAction = {
    label: "Copy invite link",
    icon: <Copy className="size-4" />,
  },
}: EmptyStateProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [copied, setCopied] = useState(false);

  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      // Clipboard access denied or unavailable — no feedback shown.
    }
    secondaryAction?.onClick?.();
  };

  return (
    <div
      ref={ref}
      className="flex w-full items-center justify-center px-4 py-10 sm:py-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="flex w-92 max-w-full flex-col items-center gap-6"
      >
        <Empty className="gap-4 border-none p-0">
          <EmptyHeader className="gap-4">
            <motion.div variants={itemVariants}>
              <EmptyMedia variant="default" className="mb-0">
                <EmptyStateIllustration />
              </EmptyMedia>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center gap-0.5"
            >
              <EmptyTitle className="text-lg font-medium text-foreground">
                {title}
              </EmptyTitle>
              <EmptyDescription className="text-center">
                {description}
              </EmptyDescription>
            </motion.div>
          </EmptyHeader>
          <motion.div variants={itemVariants}>
            <EmptyContent>
              <div className="flex items-start gap-3">
                {primaryAction && (
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="inline-flex"
                  >
                    <Button
                      size="lg"
                      onClick={primaryAction.onClick}
                      className="cursor-pointer px-4 hover:bg-primary/80"
                    >
                      {primaryAction.icon}
                      {primaryAction.label}
                    </Button>
                  </motion.div>
                )}
                {secondaryAction && (
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="inline-flex"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleCopyClick}
                      className={cn(
                        "relative cursor-pointer overflow-hidden px-4 transition-colors duration-300",
                        copied &&
                          "border-teal-400/50 dark:border-teal-400/50 text-teal-400 dark:text-teal-400 hover:text-teal-400",
                      )}
                    >
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 origin-left bg-teal-400/25"
                        initial={false}
                        animate={{ scaleX: copied ? 1 : 0 }}
                        transition={{
                          duration: copied ? COPIED_RESET_MS / 1000 : 0.2,
                          ease: copied ? "linear" : EASE,
                        }}
                      />
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={copied ? "copied" : "copy"}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.15, ease: EASE }}
                            className="inline-flex"
                          >
                            {copied ? (
                              <Check className="size-4" />
                            ) : (
                              secondaryAction.icon
                            )}
                          </motion.span>
                        </AnimatePresence>
                        {copied ? "Copied!" : secondaryAction.label}
                      </span>
                    </Button>
                  </motion.div>
                )}
              </div>
            </EmptyContent>
          </motion.div>
        </Empty>
      </motion.div>
    </div>
  );
};

export default EmptyState;
