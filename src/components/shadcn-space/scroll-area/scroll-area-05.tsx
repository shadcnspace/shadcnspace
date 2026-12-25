"use client";

import { useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Design",
  "Engineering",
  "Product",
  "Marketing",
  "Sales",
  "Support",
  "Finance",
  "Operations",
  "People",
  "Legal",
  "Data",
];

const posts = [
  { title: "How we ship design reviews in a day", tag: "Design" },
  { title: "Moving our API to edge functions", tag: "Engineering" },
  { title: "Writing a launch plan that people read", tag: "Marketing" },
  { title: "Pricing pages that answer the real question", tag: "Product" },
  { title: "Support macros without the robot voice", tag: "Support" },
  { title: "Monthly close in three days", tag: "Finance" },
];

export default function ScrollArea05() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? posts : posts.filter((post) => post.tag === active);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ScrollArea className="w-full whitespace-nowrap">
        <div role="group" aria-label="Filter by team" className="flex gap-2 pb-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={cn(
                "border-border text-muted-foreground hover:text-foreground h-8 shrink-0 cursor-pointer rounded-full border px-3.5 text-sm transition-colors",
                "aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background",
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <ul className="bg-background divide-y divide-border rounded-xl border border-border">
        {visible.length > 0 ? (
          visible.map((post) => (
            <li key={post.title} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="text-foreground text-sm">{post.title}</span>
              <span className="text-muted-foreground shrink-0 text-xs">{post.tag}</span>
            </li>
          ))
        ) : (
          <li className="text-muted-foreground px-4 py-6 text-center text-sm">
            No posts in {active} yet.
          </li>
        )}
      </ul>
    </div>
  );
}
