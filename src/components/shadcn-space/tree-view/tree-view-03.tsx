"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import {
  BellRing,
  Check,
  GitBranch,
  Mail,
  Play,
  UserCheck,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type Id = "signup" | "check" | "manager" | "tips" | "notify";
type Status = "idle" | "running" | "done" | "skipped";

type Step = { id: Id; label: string; note: string; icon: LucideIcon; tone: string; box: string };

/* The canvas is 320 by 328; every node sits at a fixed spot so the lines meet it. */
const steps: Step[] = [
  { id: "signup", label: "New signup", note: "Trigger", icon: UserPlus, tone: "bg-chart-3", box: "top-0 left-15 w-50" },
  { id: "check", label: "Paid plan?", note: "Condition", icon: GitBranch, tone: "bg-chart-5", box: "top-20 left-15 w-50" },
  { id: "manager", label: "VIP setup", note: "Action", icon: UserCheck, tone: "bg-chart-2", box: "top-44 left-0 w-38" },
  { id: "tips", label: "Send tips", note: "Email", icon: Mail, tone: "bg-chart-1", box: "top-44 right-0 w-38" },
  { id: "notify", label: "Notify team", note: "Finish", icon: BellRing, tone: "bg-primary", box: "top-70 left-15 w-50" },
];

const edges: { from: Id; to: Id; d: string }[] = [
  { from: "signup", to: "check", d: "M160 48 V80" },
  { from: "check", to: "manager", d: "M160 128 V144 Q160 152 152 152 H84 Q76 152 76 160 V176" },
  { from: "check", to: "tips", d: "M160 128 V144 Q160 152 168 152 H236 Q244 152 244 160 V176" },
  { from: "manager", to: "notify", d: "M76 224 V244 Q76 252 84 252 H152 Q160 252 160 260 V280" },
  { from: "tips", to: "notify", d: "M244 224 V244 Q244 252 236 252 H168 Q160 252 160 260 V280" },
];

export default function WorkflowTree() {
  const [paid, setPaid] = useState(true);
  const [step, setStep] = useState(-1);

  const path: Id[] = ["signup", "check", paid ? "manager" : "tips", "notify"];
  const running = step >= 0 && step < path.length;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((current) => current + 1), 900);
    return () => clearTimeout(timer);
  }, [running, step]);

  const statusOf = (id: Id): Status => {
    const at = path.indexOf(id);
    if (at < 0) return step >= 2 ? "skipped" : "idle";
    if (at < step) return "done";
    return at === step ? "running" : "idle";
  };

  const choose = (value: boolean) => {
    setPaid(value);
    setStep(-1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex w-80 max-w-full flex-col gap-4">
        <div className="relative h-82 w-80">
          <svg width="320" height="328" aria-hidden className="absolute inset-0">
            {edges.map((edge) => {
              const onPath = path.includes(edge.from) && path.includes(edge.to);
              const status = statusOf(edge.to);
              const lit = onPath && (status === "running" || status === "done");
              return (
                <g key={`${edge.from}-${edge.to}`} fill="none" strokeWidth="1.5">
                  <path d={edge.d} strokeDasharray="4 4" className="stroke-foreground/20" />
                  {lit && (
                    <motion.path
                      d={edge.d}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45 }}
                      className="stroke-primary"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {(["Yes", "No"] as const).map((label) => (
            <Badge
              key={label}
              variant="outline"
              className={cn(
                "absolute top-35.5 bg-card font-semibold",
                label === "Yes" ? "left-14" : "right-14",
                (label === "Yes") === paid ? "border-primary text-foreground" : "text-muted-foreground",
              )}
            >
              {label}
            </Badge>
          ))}

          {steps.map((node, index) => {
            const status = statusOf(node.id);
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: status === "skipped" ? 0.4 : 1, y: 0, scale: status === "running" ? 1.05 : 1 }}
                transition={{ type: "spring", stiffness: 340, damping: 24, delay: step < 0 ? index * 0.07 : 0 }}
                className={cn(
                  "absolute flex h-12 items-center gap-2 rounded-xl border bg-card px-2 shadow-sm transition-colors",
                  status === "running" && "border-primary shadow-lg",
                  status === "done" && "border-primary/50",
                  node.box,
                )}
              >
                <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg text-background", node.tone)}>
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-xs font-semibold">{node.label}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {status === "skipped" ? "Skipped" : node.note}
                  </span>
                </span>
                {status === "running" && <Spinner className="shrink-0" aria-label="Running" />}
                {status === "done" && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" aria-label="Done" />
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border bg-card p-1.5">
          <div role="group" aria-label="Test with" className="flex gap-1">
            {[true, false].map((value) => (
              <Button
                key={String(value)}
                variant={paid === value ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={paid === value}
                onClick={() => choose(value)}
                className="cursor-pointer"
              >
                {value ? "Paid user" : "Free user"}
              </Button>
            ))}
          </div>
          <Button size="sm" onClick={() => setStep(0)} disabled={running} className="cursor-pointer">
            <Play />
            {running ? "Running" : "Run flow"}
          </Button>
        </div>
        <p aria-live="polite" className="sr-only">
          {step >= path.length ? "Workflow finished" : ""}
        </p>
      </div>
    </MotionConfig>
  );
}
