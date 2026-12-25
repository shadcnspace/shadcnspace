"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon, GlobeIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

export default function InputGroup03() {
  const [slug, setSlug] = useState("launch-week");
  const [copied, setCopied] = useState(false);
  const url = `https://acme.co/blog/${slug}`;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="input-group-03-slug">Post URL</Label>
      <InputGroup>
        <InputGroupAddon>
          <GlobeIcon />
          <InputGroupText>acme.co/blog/</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="input-group-03-slug"
          value={slug}
          onChange={(event) =>
            setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))
          }
          className="pl-0"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy URL"}
            className="cursor-pointer"
          >
            {copied ? <CheckIcon className="text-teal-400" /> : <CopyIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p className="text-muted-foreground text-xs" aria-live="polite">
        {copied ? "Link copied to clipboard." : "Lowercase letters, numbers, and dashes."}
      </p>
    </div>
  );
}
