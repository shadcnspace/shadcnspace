"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { ImagePlus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Photo = { id: string; url: string; name: string };

const BASE = "https://images.shadcnspace.com/assets/gallery";

const seed: Photo[] = [
  { id: "d1", url: `${BASE}/destinations-1.webp`, name: "destinations-1.webp" },
  { id: "d2", url: `${BASE}/destinations-2.webp`, name: "destinations-2.webp" },
  { id: "d3", url: `${BASE}/destinations-3.webp`, name: "destinations-3.webp" },
];

const MAX = 6;

export default function FileUploadImageGallery() {
  const [photos, setPhotos] = useState<Photo[]>(seed);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: { "image/*": [] },
    noClick: true,
    noKeyboard: true,
    onDrop: (files) =>
      setPhotos((prev) =>
        [
          ...prev,
          ...files.map((f, i) => ({
            id: `${f.name}-${Date.now()}-${i}`,
            url: URL.createObjectURL(f),
            name: f.name,
          })),
        ].slice(0, MAX),
      ),
  });

  const remove = (photo: Photo) => {
    if (photo.url.startsWith("blob:")) URL.revokeObjectURL(photo.url);
    setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
  };

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-sm font-semibold">Gallery photos</h3>
          <p className="text-xs text-muted-foreground">
            Upload up to {MAX} images. The first one becomes the cover.
          </p>
        </div>
        <span className="text-xs text-muted-foreground">
          {photos.length}/{MAX}
        </span>
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "grid grid-cols-2 gap-3 rounded-xl border border-dashed p-3 transition-colors sm:grid-cols-3",
          isDragActive ? "border-primary bg-primary/5" : "bg-muted/30",
        )}
      >
        <input {...getInputProps()} />
        {photos.map((photo, i) => (
          <div
            key={photo.id}
            className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.url}
              alt={photo.name}
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {i === 0 && (
              <Badge className="absolute left-2 top-2" variant="secondary">
                Cover
              </Badge>
            )}
            <button
              type="button"
              aria-label={`Remove ${photo.name}`}
              onClick={() => remove(photo)}
              className="absolute right-2 top-2 flex size-6 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity hover:bg-black/80 focus-visible:opacity-100 group-hover:opacity-100"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}

        {photos.length < MAX && (
          <button
            type="button"
            onClick={open}
            className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ImagePlus className="size-5" />
            <span className="text-xs font-medium">Add photo</span>
          </button>
        )}
      </div>
    </div>
  );
}
