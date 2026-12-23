"use client";

import { useState } from "react";
import { useDropzone, type ErrorCode } from "react-dropzone";
import { CircleAlert, FileCheck, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_SIZE = 5 * 1024 * 1024;

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const messages: Partial<Record<ErrorCode | string, string>> = {
  "file-too-large": "Larger than 5 MB",
  "file-invalid-type": "Only PNG, JPG or PDF files are allowed",
  "too-many-files": "Too many files selected",
};

export default function FileUploadValidation() {
  const [accepted, setAccepted] = useState<File[]>([]);

  const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections, open } =
    useDropzone({
      accept: {
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
        "application/pdf": [".pdf"],
      },
      maxSize: MAX_SIZE,
      noClick: true,
      onDrop: (files) => setAccepted((prev) => [...prev, ...files]),
    });

  return (
    <div className="w-full max-w-md space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "flex flex-col items-center gap-2 rounded-xl border border-dashed p-8 text-center transition-colors",
          isDragReject
            ? "border-destructive bg-destructive/5"
            : isDragActive
              ? "border-primary bg-primary/5"
              : "bg-muted/30",
        )}
      >
        <input {...getInputProps()} />
        <span className="flex size-11 items-center justify-center rounded-full bg-background shadow-xs ring-1 ring-border">
          {isDragReject ? (
            <CircleAlert className="size-5 text-destructive" />
          ) : (
            <UploadCloud className="size-5 text-muted-foreground" />
          )}
        </span>
        <p className="text-sm font-medium">
          {isDragReject
            ? "This file type is not allowed"
            : isDragActive
              ? "Drop to upload"
              : "Drag and drop your files"}
        </p>
        <p className="text-xs text-muted-foreground">PNG, JPG or PDF, up to 5 MB each</p>
        <Button size="sm" variant="outline" className="mt-1 cursor-pointer" onClick={open}>
          Choose files
        </Button>
      </div>

      {fileRejections.length > 0 && (
        <ul className="space-y-2" role="alert">
          {fileRejections.map(({ file, errors }) => (
            <li
              key={file.name + file.size}
              className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/5 p-3"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="text-xs text-destructive">
                  {errors.map((e) => messages[e.code] ?? e.message).join(". ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {accepted.length > 0 && (
        <ul className="space-y-2">
          {accepted.map((file, i) => (
            <li
              key={file.name + i}
              className="flex items-center gap-3 rounded-lg border bg-card p-3"
            >
              <FileCheck className="size-4 shrink-0 text-emerald-600" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
              </div>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Remove ${file.name}`}
                className="size-7 shrink-0 cursor-pointer"
                onClick={() => setAccepted((prev) => prev.filter((_, idx) => idx !== i))}
              >
                <X className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
