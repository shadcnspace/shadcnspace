"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  Copy,
  FileSpreadsheet,
  FileText,
  ImageIcon,
  LayoutGrid,
  MoreHorizontal,
  RefreshCw,
  Share2,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  DASHBOARD,
  BREADCRUMBS,
  DATE_RANGES,
  DEFAULT_RANGE,
  TABS,
} from "@/components/shadcn-space/blocks/dashboard-header-02/data";

function RefreshButton({ onRefresh }: { onRefresh: () => void }) {
  const [refreshing, setRefreshing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const refresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    // Simulated data refresh; replace with your own fetch.
    timer.current = setTimeout(() => {
      setRefreshing(false);
      onRefresh();
    }, 900);
  };

  return (
    <Button
      variant="outline"
      size="icon-sm"
      onClick={refresh}
      disabled={refreshing}
      className="cursor-pointer"
      aria-label="Refresh dashboard data"
    >
      <RefreshCw className={cn("size-4", refreshing && "animate-spin")} />
    </Button>
  );
}

function DashboardActions({ onRefresh }: { onRefresh: () => void }) {
  const [range, setRange] = useState(DEFAULT_RANGE);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select value={range} onValueChange={(value) => value && setRange(value)}>
        <SelectTrigger size="sm" className="w-fit cursor-pointer gap-1.5">
          <CalendarDays className="text-muted-foreground size-4" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {DATE_RANGES.map((option) => (
            <SelectItem key={option} value={option} className="cursor-pointer">
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <RefreshButton onRefresh={onRefresh} />

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              className="hidden cursor-pointer gap-1.5 sm:inline-flex"
            />
          }
        >
          Export
          <ChevronDown className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={6} className="min-w-44">
          <DropdownMenuGroup>
            <DropdownMenuItem className="cursor-pointer">
              <FileSpreadsheet />
              Export as CSV
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <FileText />
              Export as PDF
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <ImageIcon />
              Export as PNG
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button size="sm" className="cursor-pointer gap-1.5">
        <Share2 className="size-4" />
        Share
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              aria-label="More dashboard actions"
            />
          }
        >
          <MoreHorizontal className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={6} className="min-w-48">
          <DropdownMenuGroup>
            <DropdownMenuItem className="cursor-pointer sm:hidden">
              <FileSpreadsheet />
              Export as CSV
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <LayoutGrid />
              Edit layout
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Copy />
              Duplicate dashboard
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" className="cursor-pointer">
            <Trash2 />
            Delete dashboard
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

const DashboardHeader = () => {
  const [updatedLabel, setUpdatedLabel] = useState("Updated 5 min ago");

  return (
    <Tabs defaultValue={TABS[0].value} className="flex flex-1 flex-col gap-0">
      <header className="bg-background sticky top-0 z-40 shrink-0 border-b">
        {/* Top row: sidebar toggle + breadcrumb */}
        <div className="flex h-12 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1 cursor-pointer" />
          <Separator
            orientation="vertical"
            className="mr-2 self-center! data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              {BREADCRUMBS.map((crumb) => (
                <Fragment key={crumb.label}>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href={crumb.href}>
                      {crumb.label}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                </Fragment>
              ))}
              <BreadcrumbItem>
                <BreadcrumbPage>{DASHBOARD.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Title row: dashboard title + actions */}
        <div className="flex flex-col gap-4 px-4 pt-2 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-xl font-semibold tracking-tight">
                {DASHBOARD.title}
              </h1>
              <Badge
                variant="outline"
                className="gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              >
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                Live
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm">
              {DASHBOARD.description}
            </p>
            <p className="text-muted-foreground text-xs">
              {updatedLabel} · Owner: {DASHBOARD.owner}
            </p>
          </div>
          <DashboardActions
            onRefresh={() => setUpdatedLabel("Updated just now")}
          />
        </div>

        {/* Dashboard sub-navigation */}
        <div className="overflow-x-auto px-4">
          <TabsList variant="line" className="gap-2 p-0 group-data-horizontal/tabs:h-10">
            {TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="cursor-pointer gap-1.5 px-2 group-data-horizontal/tabs:after:bottom-0"
              >
                {tab.label}
                {tab.count !== undefined && (
                  <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
                    {tab.count}
                  </Badge>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </header>

      {TABS.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          className="flex flex-1 flex-col gap-4 p-4"
        >
          <div className="grid auto-rows-min gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-muted/50 h-28 rounded-xl" />
            <div className="bg-muted/50 h-28 rounded-xl" />
            <div className="bg-muted/50 h-28 rounded-xl" />
            <div className="bg-muted/50 h-28 rounded-xl" />
          </div>
          <div className="bg-muted/50 text-muted-foreground flex min-h-[40vh] flex-1 items-center justify-center rounded-xl text-sm">
            {tab.label} widgets
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default DashboardHeader;
