"use client";

import { useState } from "react";
import { ChevronsUpDownIcon, PlusIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const teams = [
  { value: "acme", name: "Acme Inc", initial: "A", tint: "bg-blue-500" },
  { value: "orbit", name: "Orbit Labs", initial: "O", tint: "bg-teal-400" },
  { value: "north", name: "Northwind", initial: "N", tint: "bg-orange-400" },
];

const projects = ["marketing-site", "dashboard", "mobile-api", "docs"];

const triggerClassName =
  "text-foreground hover:bg-muted flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-sm font-medium transition-colors outline-none focus-visible:ring-ring/50 focus-visible:ring-3";

export default function Breadcrumb07() {
  const [team, setTeam] = useState("acme");
  const [project, setProject] = useState("dashboard");
  const activeTeam = teams.find((item) => item.value === team) ?? teams[0];

  return (
    <Breadcrumb>
      <BreadcrumbList className="gap-1 sm:gap-1">
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger className={triggerClassName} aria-label={`Team, ${activeTeam.name}`}>
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded text-xs font-semibold text-white",
                  activeTeam.tint,
                )}
              >
                {activeTeam.initial}
              </span>
              {activeTeam.name}
              <ChevronsUpDownIcon className="text-muted-foreground size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-52">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Teams</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={team} onValueChange={(value) => setTeam(value as string)}>
                  {teams.map((item) => (
                    <DropdownMenuRadioItem key={item.value} value={item.value}>
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded text-xs font-semibold text-white",
                          item.tint,
                        )}
                      >
                        {item.initial}
                      </span>
                      {item.name}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <PlusIcon />
                Create team
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>

        <BreadcrumbSeparator className="text-muted-foreground/50">
          <span className="text-base">/</span>
        </BreadcrumbSeparator>

        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger className={triggerClassName} aria-label={`Project, ${project}`}>
              <BreadcrumbPage className="font-medium">{project}</BreadcrumbPage>
              <ChevronsUpDownIcon className="text-muted-foreground size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-52">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Projects</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={project} onValueChange={(value) => setProject(value as string)}>
                  {projects.map((item) => (
                    <DropdownMenuRadioItem key={item} value={item}>
                      {item}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
