import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import DashboardHeader from "@/components/shadcn-space/blocks/dashboard-header-02/dashboard-header-02";

// Demo layout only: a placeholder sidebar so the header previews in context.
export default function Page() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="px-4 py-4">
          <img
            src="https://images.shadcnspace.com/assets/logo/shadcnspace.svg"
            alt="logo"
            width={140}
            height={32}
            className="block dark:hidden"
          />
          <img
            src="https://images.shadcnspace.com/assets/logo/shadcnspace-white.svg"
            alt="logo"
            width={140}
            height={32}
            className="hidden dark:block"
          />
        </SidebarHeader>
        <SidebarContent className="gap-2 px-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-muted h-8 rounded-md" />
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
      </SidebarInset>
    </SidebarProvider>
  );
}
