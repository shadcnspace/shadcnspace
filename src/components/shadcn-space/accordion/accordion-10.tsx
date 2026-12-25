"use client";

import { useState } from "react";
import { CreditCardIcon, FolderIcon, UsersIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const modules = [
  {
    value: "projects",
    label: "Projects",
    icon: FolderIcon,
    tint: "bg-blue-500/15 text-blue-500",
    permissions: ["View projects", "Create projects", "Archive projects", "Delete projects"],
  },
  {
    value: "members",
    label: "Members",
    icon: UsersIcon,
    tint: "bg-teal-400/15 text-teal-400",
    permissions: ["View members", "Invite members", "Change roles"],
  },
  {
    value: "billing",
    label: "Billing",
    icon: CreditCardIcon,
    tint: "bg-orange-400/15 text-orange-400",
    permissions: ["View invoices", "Update payment method", "Change plan"],
  },
];

export default function Accordion10() {
  const [granted, setGranted] = useState<string[]>([
    "View projects",
    "Create projects",
    "View members",
    "Invite members",
    "View invoices",
  ]);

  const toggle = (permission: string, on: boolean) =>
    setGranted((current) =>
      on ? [...current, permission] : current.filter((item) => item !== permission),
    );

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <p className="text-foreground text-base font-semibold">Editor role</p>
        <p className="text-muted-foreground text-sm">Choose what editors can do in each area.</p>
      </div>
      <Accordion
        defaultValue={["projects"]}
        className="bg-background rounded-xl border border-border"
      >
        {modules.map((module) => {
          const count = module.permissions.filter((item) => granted.includes(item)).length;
          return (
            <AccordionItem key={module.value} value={module.value}>
              <AccordionTrigger className="cursor-pointer items-center px-4 py-3 hover:no-underline">
                <span className="flex flex-1 items-center gap-3">
                  <span className={cn("flex size-8 items-center justify-center rounded-lg", module.tint)}>
                    <module.icon className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{module.label}</span>
                  <Badge variant="outline" className="ml-auto mr-2 font-normal tabular-nums">
                    {count} of {module.permissions.length}
                  </Badge>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-3">
                <ul className="flex flex-col gap-1 pl-11">
                  {module.permissions.map((permission) => {
                    const id = `accordion-10-${permission.toLowerCase().replace(/\s+/g, "-")}`;
                    return (
                      <li key={permission} className="flex items-center justify-between py-1.5">
                        <label htmlFor={id} className="text-foreground text-sm">
                          {permission}
                        </label>
                        <Switch
                          id={id}
                          checked={granted.includes(permission)}
                          onCheckedChange={(on) => toggle(permission, on)}
                        />
                      </li>
                    );
                  })}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
