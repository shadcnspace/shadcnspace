"use client";

import { Fragment, useEffect, useState } from "react";
import { CheckIcon, CopyIcon, FileCodeIcon, FolderIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

const segments = ["src", "components", "ui", "button.tsx"];

export default function Breadcrumb08() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(segments.join("/"));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-background flex w-full max-w-lg items-center justify-between gap-3 rounded-lg border border-border py-1.5 pr-1.5 pl-3">
      <Breadcrumb className="min-w-0">
        <BreadcrumbList className="flex-nowrap gap-1 font-mono text-xs sm:gap-1">
          {segments.map((segment, index) => {
            const isLast = index === segments.length - 1;
            return (
              <Fragment key={segment}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="flex items-center gap-1.5 truncate">
                      <FileCodeIcon className="size-3.5 text-blue-500" />
                      {segment}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink
                      href="#"
                      className="flex items-center gap-1.5 underline-offset-4 hover:underline"
                    >
                      <FolderIcon className="size-3.5 text-amber-300" />
                      {segment}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && (
                  <BreadcrumbSeparator className="text-muted-foreground/50">
                    <span>/</span>
                  </BreadcrumbSeparator>
                )}
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={copy}
        aria-label={copied ? "Path copied" : "Copy path"}
        className="text-muted-foreground shrink-0 cursor-pointer"
      >
        {copied ? <CheckIcon className="text-teal-400" /> : <CopyIcon />}
      </Button>
    </div>
  );
}
