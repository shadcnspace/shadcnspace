"use client";

import { useState } from "react";
import { usePanelRef } from "react-resizable-panels";
import {
  FolderIcon,
  HomeIcon,
  InboxIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  SettingsIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", icon: HomeIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Settings", icon: SettingsIcon },
];

export default function Resizable05() {
  const sidebarRef = usePanelRef();
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Inbox");

  const toggle = () => {
    const panel = sidebarRef.current;
    if (!panel) return;
    if (panel.isCollapsed()) panel.expand();
    else panel.collapse();
  };

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="bg-background min-h-72 w-full max-w-xl rounded-xl border border-border"
    >
      <ResizablePanel
        panelRef={sidebarRef}
        defaultSize="32%"
        minSize="22%"
        maxSize="45%"
        collapsible
        collapsedSize="56px"
        onResize={(size) => setCollapsed(size.inPixels < 100)}
      >
        <nav aria-label="Workspace" className="flex h-full flex-col gap-1 p-2">
          {nav.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(item.label)}
              aria-current={active === item.label ? "page" : undefined}
              aria-label={collapsed ? item.label : undefined}
              className={cn(
                "text-muted-foreground hover:bg-muted hover:text-foreground flex h-9 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors",
                active === item.label && "bg-muted text-foreground",
                collapsed && "justify-center px-0",
              )}
            >
              <item.icon className="size-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </nav>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="68%">
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 border-b border-border p-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggle}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="text-muted-foreground cursor-pointer"
            >
              {collapsed ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
            </Button>
            <span className="text-foreground text-sm font-medium">{active}</span>
          </div>
          <div className="text-muted-foreground flex flex-1 items-center justify-center p-6 text-sm">
            Drag the handle or use the button to collapse the sidebar.
          </div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
