"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEFAULT_AVATAR =
  "https://images.shadcnspace.com/assets/shadcn-dashboard/profile/user-1.webp";

export default function FileUploadAvatar() {
  const [src, setSrc] = useState<string | undefined>(DEFAULT_AVATAR);

  const replace = (next?: string) => {
    setSrc((prev) => {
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
    <div className="flex w-full max-w-md items-center gap-5">
      <div {...getRootProps()} className="relative shrink-0">
        <input {...getInputProps()} />
        <button
          type="button"
          onClick={open}
          aria-label="Change profile photo"
          className={cn(
            "group relative block cursor-pointer rounded-full outline-none ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring",
            isDragActive && "ring-2 ring-primary",
          )}
        >
          <Avatar className="size-24">
            <AvatarImage src={src} alt="Profile photo" />
            <AvatarFallback className="text-2xl">MC</AvatarFallback>
          </Avatar>
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center rounded-full bg-black/55 text-white transition-opacity",
              isDragActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
            )}
          >
            <Camera className="size-6" />
          </span>
        </button>
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-semibold">Profile photo</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Drop an image onto the avatar, or choose one. JPG, PNG or WebP up to 2 MB.
        </p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="cursor-pointer" onClick={open}>
            Upload new
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="cursor-pointer"
            disabled={!src}
            onClick={() => replace(undefined)}
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
