"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CodeIcon, CopyIcon, EyeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const snippet = `import { Button } from "@/components/ui/button";

export function Subscribe() {
  return <Button size="sm">Subscribe</Button>;
}`;

export default function Tabs21() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Tabs defaultValue="preview" className="bg-background w-full max-w-lg gap-0 overflow-hidden rounded-xl border border-border">
      <div className="flex items-center justify-between border-b border-border px-2 py-1.5">
        <TabsList variant="line">
          <TabsTrigger value="preview" className="cursor-pointer px-2.5">
            <EyeIcon />
            Preview
          </TabsTrigger>
          <TabsTrigger value="code" className="cursor-pointer px-2.5">
            <CodeIcon />
            Code
          </TabsTrigger>
        </TabsList>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={copy}
          aria-label={copied ? "Code copied" : "Copy code"}
          className="text-muted-foreground cursor-pointer"
        >
          {copied ? <CheckIcon className="text-teal-400" /> : <CopyIcon />}
        </Button>
      </div>

      <TabsContent value="preview" className="bg-muted/30 flex min-h-48 items-center justify-center p-8">
        <Button size="sm" className="cursor-pointer">
          Subscribe
        </Button>
      </TabsContent>
      <TabsContent value="code" className="min-h-48">
        <div className="text-muted-foreground border-b border-border px-4 py-2 font-mono text-xs">
          subscribe.tsx
        </div>
        <pre className="text-foreground/90 overflow-x-auto p-4 font-mono text-xs leading-relaxed">
          <code>{snippet}</code>
        </pre>
      </TabsContent>
    </Tabs>
  );
}
