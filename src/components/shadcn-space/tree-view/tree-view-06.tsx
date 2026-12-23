"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import {
  Check,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Copy,
  FileCode2,
  FileJson,
  FileImage,
  Folder,
  FolderOpen,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

type Node = { name: string; status?: "M" | "U"; children?: Node[] };
type Row = { node: Node; path: string; parent: string | null; level: number };

const files: Node[] = [
  {
    name: "src",
    children: [
      {
        name: "app",
        children: [{ name: "layout.tsx" }, { name: "page.tsx", status: "M" }],
      },
      {
        name: "components",
        children: [{ name: "button.tsx" }, { name: "hero.tsx", status: "U" }],
      },
    ],
  },
  { name: "public", children: [{ name: "logo.png" }] },
  { name: "package.json", status: "M" },
];

const kinds: Record<string, { icon: LucideIcon; color: string }> = {
  tsx: { icon: FileCode2, color: "text-chart-3" },
  json: { icon: FileJson, color: "text-chart-5" },
  png: { icon: FileImage, color: "text-chart-2" },
};

const folderPaths = (nodes: Node[], base = ""): string[] =>
  nodes.flatMap((node) => {
    const path = base ? `${base}/${node.name}` : node.name;
    return node.children ? [path, ...folderPaths(node.children, path)] : [];
  });

const allFolders = folderPaths(files);

/* The rows on screen, top to bottom. A search opens every folder that has a match. */
function visibleRows(nodes: Node[], open: string[], query: string, parent: string | null = null, level = 1): Row[] {
  return nodes.flatMap((node) => {
    const path = parent ? `${parent}/${node.name}` : node.name;
    const row = { node, path, parent, level };
    const matches = node.name.toLowerCase().includes(query);
    if (!node.children) return !query || matches ? [row] : [];
    const inside = query || open.includes(path) ? visibleRows(node.children, open, query, path, level + 1) : [];
    return !query || matches || inside.length ? [row, ...inside] : [];
  });
}

export default function FileTree() {
  const group = useId();
  const tree = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(["src", "src/app"]);
  const [selected, setSelected] = useState("src/app/page.tsx");
  const [focused, setFocused] = useState("src/app/page.tsx");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const query = search.trim().toLowerCase();
  const rows = visibleRows(files, open, query);
  const tabStop = rows.some((row) => row.path === focused) ? focused : rows[0]?.path;
  const allOpen = open.length === allFolders.length;

  const toggle = (path: string) =>
    setOpen((current) => (current.includes(path) ? current.filter((item) => item !== path) : [...current, path]));

  const activate = (row: Row) => {
    setFocused(row.path);
    setCopied(false);
    if (!row.node.children) setSelected(row.path);
    else if (!query) toggle(row.path);
  };

  const focusRow = (path: string) => {
    setFocused(path);
    tree.current?.querySelector<HTMLElement>(`[data-path="${path}"]`)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const index = rows.findIndex((row) => row.path === tabStop);
    const row = rows[index];
    if (!row) return;
    const folder = Boolean(row.node.children);
    const expanded = folder && (query !== "" || open.includes(row.path));
    let next: string | null | undefined;

    if (event.key === "ArrowDown") next = rows[index + 1]?.path;
    else if (event.key === "ArrowUp") next = rows[index - 1]?.path;
    else if (event.key === "Home") next = rows[0].path;
    else if (event.key === "End") next = rows[rows.length - 1].path;
    else if (event.key === "ArrowRight") {
      if (folder && !expanded) toggle(row.path);
      else if (expanded) next = rows[index + 1]?.path;
    } else if (event.key === "ArrowLeft") {
      if (expanded && !query) toggle(row.path);
      else next = row.parent;
    } else return;

    event.preventDefault();
    if (next) focusRow(next);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(selected);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-80 max-w-full overflow-hidden rounded-2xl border bg-card shadow-lg">
        <div className="flex items-center gap-2 border-b p-2">
          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search files"
              aria-label="Search files"
            />
          </InputGroup>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setOpen(allOpen ? [] : allFolders)}
            disabled={query !== ""}
            aria-label={allOpen ? "Collapse all folders" : "Expand all folders"}
            className="cursor-pointer"
          >
            {allOpen ? <ChevronsDownUp /> : <ChevronsUpDown />}
          </Button>
        </div>

        <LayoutGroup id={group}>
          <div ref={tree} role="tree" aria-label="Project files" onKeyDown={onKeyDown} className="min-h-48 p-2">
            <AnimatePresence initial={false}>
              {rows.map((row) => {
                const { node, path, level } = row;
                const folder = Boolean(node.children);
                const expanded = folder && (query !== "" || open.includes(path));
                const current = path === selected;
                const kind = kinds[node.name.split(".").pop() ?? ""];
                const Icon = folder ? (expanded ? FolderOpen : Folder) : (kind?.icon ?? FileCode2);
                /* Highlights begin at this row's own level; each guide is 20px wide. */
                const indent = (level - 1) * 20 + 4;
                const at = query ? node.name.toLowerCase().indexOf(query) : -1;

                return (
                  <Button
                    key={path}
                    variant="ghost"
                    role="treeitem"
                    data-path={path}
                    aria-level={level}
                    aria-expanded={folder ? expanded : undefined}
                    aria-selected={current}
                    tabIndex={path === tabStop ? 0 : -1}
                    onClick={() => activate(row)}
                    render={
                      <motion.button
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 30, opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    }
                    className="relative isolate flex w-full cursor-pointer justify-start gap-0 overflow-hidden rounded-lg border-0 px-2 py-0 font-normal transition-colors hover:bg-transparent aria-expanded:bg-transparent dark:hover:bg-transparent"
                  >
                    {current && (
                      <motion.span
                        aria-hidden
                        layoutId="file-selection"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        style={{ left: indent }}
                        className="absolute inset-y-0 right-0 -z-10 rounded-lg bg-muted"
                      />
                    )}
                    {!current && (
                      <span
                        aria-hidden
                        style={{ left: indent }}
                        className="absolute inset-y-0 right-0 -z-10 rounded-lg transition-colors group-hover/button:bg-muted/60"
                      />
                    )}
                    {/* One guide line for each level above this row. */}
                    {Array.from({ length: level - 1 }, (_, depth) => (
                      <span key={depth} aria-hidden className="ml-1.5 h-full w-3.5 shrink-0 border-l border-foreground/15" />
                    ))}
                    <motion.span animate={{ rotate: expanded ? 90 : 0 }} className={cn("mr-1 text-muted-foreground", !folder && "invisible")}>
                      <ChevronRight className="size-3.5" />
                    </motion.span>
                    <Icon className={cn("mr-2", folder ? "fill-chart-4/30 text-chart-4" : kind?.color)} />
                    <span className={cn("min-w-0 truncate", (folder || current) && "font-medium")}>
                      {at < 0 ? (
                        node.name
                      ) : (
                        <>
                          {node.name.slice(0, at)}
                          <mark className="rounded-xs bg-chart-4/40 text-foreground">{node.name.slice(at, at + query.length)}</mark>
                          {node.name.slice(at + query.length)}
                        </>
                      )}
                    </span>
                    {node.status && (
                      <Badge
                        variant="outline"
                        title={node.status === "M" ? "Modified" : "Untracked"}
                        className={cn("ml-auto size-5 px-0", node.status === "M" ? "border-chart-5" : "border-chart-2")}
                      >
                        {node.status}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </AnimatePresence>
            {rows.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No files match “{search.trim()}”</p>}
          </div>
        </LayoutGroup>

        <div className="flex items-center gap-2 border-t bg-muted/40 py-1.5 pr-1.5 pl-3">
          <motion.span
            key={selected}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            aria-live="polite"
            className="min-w-0 flex-1 truncate font-mono text-xs"
          >
            {selected}
          </motion.span>
          <Button variant="ghost" size="icon-sm" onClick={copy} aria-label={copied ? "Path copied" : "Copy file path"} className="cursor-pointer">
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
      </div>
    </MotionConfig>
  );
}
