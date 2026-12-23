"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Image as ImageIcon, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEFAULT_COVER =
  "https://images.shadcnspace.com/assets/gallery/destinations-2.webp";

export default function FileUploadCoverImage() {
  const [cover, setCover] = useState<string | null>(DEFAULT_COVER);

  const replace = (next: string | null) => {
    setCover((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return next;
    });
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    noClick: true,
    noKeyboard: true,
    onDrop: (files) => {
      if (files[0]) replace(URL.createObjectURL(files[0]));
    },
  });

  return (
    <div className="w-full max-w-xl space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Cover image</h3>
        <span className="text-xs text-muted-foreground">1600 × 600 recommended</span>
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "group relative aspect-8/3 w-full overflow-hidden rounded-xl border transition-colors",
          !cover && "border-dashed bg-muted/30",
          isDragActive && "border-primary ring-3 ring-primary/20",
        )}
      >
        <input {...getInputProps()} />
        {cover ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover} alt="Cover" className="size-full object-cover" />
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center gap-2 bg-black/50 transition-opacity",
                isDragActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100",
              )}
            >
              {isDragActive ? (
                <span className="text-sm font-medium text-white">Drop to replace</span>
              ) : (
                <>
                  <Button size="sm" variant="secondary" className="cursor-pointer" onClick={open}>
                    <Pencil /> Change
                  </Button>
                  <Button size="sm" variant="secondary" className="cursor-pointer" onClick={() => replace(null)}>
                    <Trash2 /> Remove
                  </Button>
                </>
              )}
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={open}
            className="flex size-full cursor-pointer flex-col items-center justify-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <ImageIcon className="size-7" />
            <span className="text-sm font-medium">
              {isDragActive ? "Drop your image here" : "Click or drag an image to add a cover"}
            </span>
            <span className="text-xs">PNG, JPG or WebP up to 5 MB</span>
          </button>
        )}
      </div>
    </div>
  );
}
