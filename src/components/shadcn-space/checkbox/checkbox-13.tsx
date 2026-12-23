"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const permissions = ["View", "Edit", "Delete"];

// Each level includes the ones before it, so the array index is the access level.
const access = [
  { label: "No access", className: "bg-muted text-muted-foreground" },
  { label: "Viewer", className: "bg-sky-400/15 text-sky-400" },
  { label: "Editor", className: "bg-teal-400/15 text-teal-400" },
  { label: "Full access", className: "bg-red-500/15 text-red-500" },
];

const resources = [
  { id: "projects", name: "Projects" },
  { id: "members", name: "Members" },
  { id: "billing", name: "Billing" },
  { id: "api-keys", name: "API keys" },
];

const initialLevels: Record<string, number> = { projects: 2, members: 1, billing: 0, "api-keys": 0 };

const total = resources.length * permissions.length;

const CheckboxDemo = () => {
  const [saved, setSaved] = useState(initialLevels);
  const [levels, setLevels] = useState(initialLevels);
  // Levels from before the last save, kept so it can be summarised and undone.
  const [status, setStatus] = useState<"editing" | "saving" | "saved">("editing");
  const [previous, setPrevious] = useState<Record<string, number> | null>(null);

  const granted = resources.reduce((sum, { id }) => sum + levels[id], 0);
  const changes = resources.reduce((sum, { id }) => sum + Math.abs(levels[id] - saved[id]), 0);

  const updated = previous ? resources.filter(({ id }) => previous[id] !== saved[id]) : [];

  // Stands in for the request that would save the role.
  useEffect(() => {
    if (status !== "saving") return;
    const timer = setTimeout(() => {
      setPrevious(saved);
      setSaved(levels);
      setStatus("saved");
    }, 900);
    return () => clearTimeout(timer);
  }, [status, saved, levels]);

  const toggle = (id: string, index: number, checked: boolean) => {
    setLevels((current) => ({ ...current, [id]: checked ? index + 1 : index }));
  };

  const undo = () => {
    if (!previous) return;
    setSaved(previous);
    setLevels(previous);
    setStatus("editing");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-background">
        <div inert={status === "saved"}>
          <div className="border-b border-border px-4 py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Editor role</p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {granted} of {total} permissions
              </p>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Resource</TableHead>
                {permissions.map((permission) => (
                  <TableHead key={permission} className="w-16 text-center">
                    {permission}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((resource) => {
                const level = levels[resource.id];
                return (
                  <TableRow key={resource.id}>
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-2">
                        <p className="w-20 text-sm text-foreground">{resource.name}</p>
                        <Badge variant="secondary" className={access[level].className}>
                          {access[level].label}
                        </Badge>
                      </div>
                    </TableCell>
                    {permissions.map((permission, index) => (
                      <TableCell key={permission} className="text-center">
                        <div className="flex justify-center">
                          <Checkbox
                            disabled={status === "saving"}
                            checked={level > index}
                            onCheckedChange={(value) => toggle(resource.id, index, value)}
                            aria-label={`${permission} ${resource.name}`}
                          />
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums" aria-live="polite">
              {changes > 0 ? (
                <>
                  <span className="size-1.5 rounded-full bg-orange-400" />
                  {changes} unsaved {changes === 1 ? "change" : "changes"}
                </>
              ) : (
                "No changes yet"
              )}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={!changes || status === "saving"} onClick={() => setLevels(saved)}>
                Discard
              </Button>
              <Button size="sm" disabled={!changes || status === "saving"} onClick={() => setStatus("saving")}>
                {status === "saving" && <Spinner />}
                {status === "saving" ? "Saving" : "Save"}
              </Button>
            </div>
          </div>
        </div>

          <AnimatePresence>
            {status === "saved" && previous && (
              <motion.div
                role="status"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background p-6"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="flex size-16 items-center justify-center rounded-full bg-teal-400/15 text-teal-400"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-8" aria-hidden="true">
                    <motion.path
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.25, duration: 0.4 }}
                    />
                  </svg>
                </motion.span>
                <p className="text-sm font-medium text-foreground">Editor role updated</p>
                <ul className="flex w-full flex-col gap-2">
                  {updated.map(({ id, name }, index) => (
                    <motion.li
                      key={id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.12 }}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-xs"
                    >
                      <span className="text-foreground">{name}</span>
                      <span className="flex items-center gap-2 text-muted-foreground">
                        {access[previous[id]].label} to
                        <Badge variant="secondary" className={access[saved[id]].className}>
                          {access[saved[id]].label}
                        </Badge>
                      </span>
                    </motion.li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={undo}>
                    Undo
                  </Button>
                  <Button size="sm" autoFocus onClick={() => setStatus("editing")}>
                    Done
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default CheckboxDemo;
