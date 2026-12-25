"use client";

import { useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const code = `export function Greeting({ name }) {
  return (
    <div className="card">
      <h2>Hello, {name}</h2>
      <p>Welcome back to your space.</p>
    </div>
  );
}`;

export default function Resizable06() {
  const [editor, setEditor] = useState(50);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <div className="text-muted-foreground flex justify-between text-xs tabular-nums">
        <span>Editor {Math.round(editor)}%</span>
        <span>Preview {Math.round(100 - editor)}%</span>
      </div>
      <ResizablePanelGroup
        orientation="horizontal"
        className="bg-background min-h-72 rounded-xl border border-border"
      >
        <ResizablePanel
          defaultSize="50%"
          minSize="25%"
          onResize={(size) => setEditor(size.asPercentage)}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 border-b border-border px-3 py-2">
              <span className="size-2 rounded-full bg-orange-400" />
              <span className="size-2 rounded-full bg-amber-300" />
              <span className="size-2 rounded-full bg-teal-400" />
              <span className="text-muted-foreground ml-2 font-mono text-xs">greeting.tsx</span>
            </div>
            <pre className="text-foreground/90 flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed">
              <code>{code}</code>
            </pre>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="50%" minSize="25%">
          <div className="flex h-full flex-col">
            <div className="border-b border-border px-3 py-2">
              <span className="text-muted-foreground text-xs">Preview</span>
            </div>
            <div className="bg-muted/40 flex flex-1 items-center justify-center p-6">
              <div className="bg-background w-full max-w-56 rounded-lg border border-border p-4">
                <h2 className="text-foreground text-base font-semibold">Hello, Alex</h2>
                <p className="text-muted-foreground text-sm">Welcome back to your space.</p>
              </div>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
