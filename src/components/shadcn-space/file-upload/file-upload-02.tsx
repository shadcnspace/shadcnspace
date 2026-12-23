"use client";

import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Check, FileText, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Item = { id: string; name: string; size: number; progress: number };

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const seed: Item[] = [
  { id: "seed-1", name: "q4-financial-report.pdf", size: 2.4 * 1024 * 1024, progress: 100 },
  { id: "seed-2", name: "brand-guidelines.pdf", size: 1.1 * 1024 * 1024, progress: 42 },
];

export default function FileUploadProgressList() {
  const [items, setItems] = useState<Item[]>(seed);

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) =>
        prev.some((i) => i.progress < 100)
          ? prev.map((i) =>
              i.progress < 100
                ? { ...i, progress: Math.min(100, i.progress + Math.random() * 12 + 4) }
                : i,
            )
          : prev,
      );
    }, 400);
    return () => clearInterval(id);
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    noClick: true,
    onDrop: (files) =>
      setItems((prev) => [
        ...prev,
        ...files.map((f, i) => ({
          id: `${f.name}-${Date.now()}-${i}`,
          name: f.name,
          size: f.size,
          progress: 0,
        })),
      ]),
  });

  return (
    <div className="w-full max-w-md space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "flex flex-col items-center gap-2 rounded-xl border border-dashed p-8 text-center transition-colors",
          isDragActive ? "border-primary bg-primary/5" : "bg-muted/30",
        )}
      >
        <input {...getInputProps()} />
        <span className="flex size-11 items-center justify-center rounded-full bg-background shadow-xs ring-1 ring-border">
          <UploadCloud className="size-5 text-muted-foreground" />
        </span>
        <p className="text-sm font-medium">
          {isDragActive ? "Drop to upload" : "Drag files here to upload"}
        </p>
        <p className="text-xs text-muted-foreground">PDF, DOC or images up to 10 MB</p>
        <Button size="sm" variant="outline" className="mt-1 cursor-pointer" onClick={open}>
          Browse files
        </Button>
      </div>

      <ul className="space-y-2">
        {items.map((item) => {
          const done = item.progress >= 100;
          return (
            <li key={item.id} className="flex items-center gap-3 rounded-lg border bg-card p-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                <FileText className="size-4 text-muted-foreground" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatSize(item.size)}
                  </span>
                </div>
                {done ? (
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-emerald-600">
                    <Check className="size-3" /> Uploaded
                  </p>
                ) : (
                  <div className="mt-1.5 flex items-center gap-2">
                    <Progress value={item.progress} className="gap-0 [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:rounded-full [&_[data-slot=progress-track]]:bg-muted [&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-indicator]]:bg-primary" />
                    <span className="w-8 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                      {Math.round(item.progress)}%
                    </span>
                  </div>
                )}
              </div>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Remove ${item.name}`}
                className="size-7 shrink-0 cursor-pointer"
                onClick={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
              >
                <X className="size-4" />
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
