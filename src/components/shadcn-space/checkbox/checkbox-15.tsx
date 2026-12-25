"use client";

import { useState } from "react";
import { Download, FileSpreadsheet } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "plan", label: "Plan" },
  { key: "revenue", label: "Revenue" },
  { key: "joined", label: "Joined" },
] as const;

type ColumnKey = (typeof columns)[number]["key"];

const customers: Record<ColumnKey, string>[] = [
  { name: "Ava Chen", email: "ava@example.com", plan: "Pro", revenue: "$240", joined: "Jan 12" },
  { name: "Liam Patel", email: "liam@example.com", plan: "Team", revenue: "$890", joined: "Mar 03" },
  { name: "Noah Kim", email: "noah@example.com", plan: "Free", revenue: "$0", joined: "Jun 27" },
];

const CheckboxDemo = () => {
  const [selected, setSelected] = useState<ColumnKey[]>(["name", "plan"]);
  const [exported, setExported] = useState(false);

  // Filtering the column list keeps the table order stable, whatever order boxes are ticked in.
  const visible = columns.filter((column) => selected.includes(column.key));

  const toggle = (key: ColumnKey, checked: boolean) => {
    setExported(false);
    setSelected((current) => (checked ? [...current, key] : current.filter((item) => item !== key)));
  };

  const exportCsv = () => {
    const lines = [visible.map((column) => column.label), ...customers.map((row) => visible.map((column) => row[column.key]))];
    const url = URL.createObjectURL(new Blob([lines.map((line) => line.join(",")).join("\n")], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "customers.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExported(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Export customers</CardTitle>
          <CardDescription>Tick the columns to include in your file.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div role="group" aria-label="Columns" className="flex flex-wrap gap-x-4 gap-y-3">
            {columns.map((column) => (
              <label key={column.key} className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <Checkbox checked={selected.includes(column.key)} onCheckedChange={(value) => toggle(column.key, value)} />
                {column.label}
              </label>
            ))}
          </div>

          <div className="flex h-44 flex-col justify-center overflow-hidden rounded-lg border border-border">
            {visible.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    {visible.map((column) => (
                      <TableHead key={column.key}>
                        <motion.span initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
                          {column.label}
                        </motion.span>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer, index) => (
                    <TableRow key={customer.email}>
                      {visible.map((column) => (
                        <TableCell key={column.key}>
                          <motion.span
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08 }}
                            className="inline-block"
                          >
                            {customer[column.key]}
                          </motion.span>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center text-sm text-muted-foreground">Tick a column to see a preview.</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex min-h-16 items-center justify-between gap-3">
          <div aria-live="polite" className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={exported ? "done" : "count"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                {exported ? (
                  <>
                    <FileSpreadsheet className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate font-medium text-foreground">customers.csv downloaded</span>
                  </>
                ) : (
                  `${visible.length} of ${columns.length} columns`
                )}
              </motion.p>
            </AnimatePresence>
          </div>
          <Button size="sm" disabled={!visible.length} onClick={exportCsv}>
            <Download aria-hidden="true" />
            Export CSV
          </Button>
        </CardFooter>
      </Card>
    </MotionConfig>
  );
};

export default CheckboxDemo;
