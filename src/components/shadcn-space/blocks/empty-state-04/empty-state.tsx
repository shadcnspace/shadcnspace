"use client";

import { useRef, useState } from "react";
import { CloudUpload, FileText, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Upload = { id: string; name: string; size: number; progress: number };

const ACCEPTED = ".pdf,.png,.jpg,.jpeg,.csv,.docx";
const MAX_MB = 10;

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const UploadFirstFileEmptyState = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Simulated upload progress; replace with your upload API.
  const startUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const tooBig = Array.from(files).find((f) => f.size > MAX_MB * 1024 * 1024);
    if (tooBig) {
      setError(`${tooBig.name} is larger than ${MAX_MB} MB.`);
      return;
    }
    setError(null);
    const added = Array.from(files).map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      size: file.size,
      progress: 0,
    }));
    setUploads((prev) => [...prev, ...added]);
    added.forEach((upload) => {
      const timer = setInterval(() => {
        setUploads((prev) =>
          prev.map((u) =>
            u.id === upload.id
              ? { ...u, progress: Math.min(100, u.progress + 20) }
              : u,
          ),
        );
      }, 300);
      setTimeout(() => clearInterval(timer), 1600);
    });
  };

  return (
    <Card className="w-full max-w-lg">
      <CardContent className="flex flex-col gap-4">
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            startUpload(event.dataTransfer.files);
          }}
          className={cn(
            "rounded-xl border-2 border-dashed transition-colors",
            dragging ? "border-primary bg-primary/5" : "border-border",
          )}
        >
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className={cn(dragging && "bg-primary/10 text-primary")}
              >
                <CloudUpload />
              </EmptyMedia>
              <EmptyTitle className="text-base">
                {dragging ? "Drop to Upload" : "Upload Your First File"}
              </EmptyTitle>
              <EmptyDescription className="text-sm">
                Drag and drop files here, or browse from your computer. PDF,
                images, CSV or DOCX up to {MAX_MB} MB.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                onClick={() => inputRef.current?.click()}
                className="hover:cursor-pointer gap-1.5"
              >
                <CloudUpload className="size-3.5" />
                Browse files
              </Button>
              <Input
                ref={inputRef}
                type="file"
                multiple
                accept={ACCEPTED}
                className="sr-only"
                aria-label="Choose files to upload"
                onChange={(event) => {
                  startUpload(event.target.files);
                  event.target.value = "";
                }}
              />
            </EmptyContent>
          </Empty>
        </div>

        {error && (
          <p role="alert" className="text-destructive text-sm">
            {error}
          </p>
        )}

        {uploads.length > 0 && (
          <ul className="flex flex-col gap-2">
            {uploads.map((upload) => (
              <li
                key={upload.id}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <FileText className="text-muted-foreground size-5 shrink-0" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="truncate font-medium">{upload.name}</span>
                    <span className="text-muted-foreground shrink-0 text-xs">
                      {upload.progress < 100
                        ? `${upload.progress}%`
                        : formatSize(upload.size)}
                    </span>
                  </div>
                  <Progress
                    value={upload.progress}
                    aria-label={`Uploading ${upload.name}`}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove ${upload.name}`}
                  onClick={() =>
                    setUploads((prev) => prev.filter((u) => u.id !== upload.id))
                  }
                  className="hover:cursor-pointer"
                >
                  <X className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default UploadFirstFileEmptyState;
