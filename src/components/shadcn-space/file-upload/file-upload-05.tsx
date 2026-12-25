"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export default function FileUploadCompactInput() {
  const [file, setFile] = useState<File | null>(null);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    multiple: false,
    noClick: true,
    noKeyboard: true,
    onDrop: (files) => setFile(files[0] ?? null),
  });

  return (
    <div className="w-full max-w-md space-y-2">
      <label className="text-sm font-medium">Resume</label>
      <div
        {...getRootProps()}
        className={cn(
          "flex items-center gap-3 rounded-lg border bg-background p-2 pl-3 transition-colors",
          isDragActive && "border-primary bg-primary/5 ring-3 ring-primary/20",
        )}
      >
        <input {...getInputProps()} />
        {file ? (
          <>
            <FileText className="size-4 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Remove file"
              className="size-8 shrink-0 cursor-pointer"
              onClick={() => setFile(null)}
            >
              <X className="size-4" />
            </Button>
          </>
        ) : (
          <>
            <Paperclip className="size-4 shrink-0 text-muted-foreground" />
            <p className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
              {isDragActive ? "Drop your file here" : "No file selected"}
            </p>
            <Button size="sm" variant="outline" className="shrink-0 cursor-pointer" onClick={open}>
              Browse
            </Button>
          </>
        )}
      </div>
      <p className="text-xs text-muted-foreground">PDF or DOC up to 10 MB. You can also drag a file in.</p>
    </div>
  );
}
