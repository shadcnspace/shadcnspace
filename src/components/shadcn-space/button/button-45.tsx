"use client";

import { useEffect, useState } from "react";
import { CheckIcon, DownloadIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type State = "idle" | "downloading" | "done";

export default function Button45() {
  const [state, setState] = useState<State>("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (state !== "downloading") return;
    if (progress >= 100) {
      setState("done");
      return;
    }
    const timer = setTimeout(
      () => setProgress((value) => Math.min(100, value + Math.ceil(Math.random() * 12))),
      120,
    );
    return () => clearTimeout(timer);
  }, [state, progress]);

  const start = () => {
    setProgress(0);
    setState("downloading");
  };

  const cancel = () => {
    setState("idle");
    setProgress(0);
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        onClick={state === "idle" ? start : state === "done" ? cancel : undefined}
        aria-live="polite"
        className={cn(
          "relative h-10 w-48 cursor-pointer overflow-hidden",
          state === "done" && "border-teal-400 text-teal-400 hover:text-teal-400",
        )}
      >
        {state === "downloading" && (
          <span
            aria-hidden
            className="absolute inset-y-0 left-0 bg-blue-500/15 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        )}
        <span className="relative flex items-center gap-2">
          {state === "idle" && (
            <>
              <DownloadIcon />
              Download report
            </>
          )}
          {state === "downloading" && (
            <>
              <span className="tabular-nums">{progress}%</span>
              <span className="text-muted-foreground">of 24 MB</span>
            </>
          )}
          {state === "done" && (
            <>
              <CheckIcon />
              Saved to Downloads
            </>
          )}
        </span>
      </Button>
      {state === "downloading" && (
        <Button
          variant="ghost"
          size="icon"
          onClick={cancel}
          aria-label="Cancel download"
          className="text-muted-foreground size-10 cursor-pointer"
        >
          <XIcon />
        </Button>
      )}
    </div>
  );
}
