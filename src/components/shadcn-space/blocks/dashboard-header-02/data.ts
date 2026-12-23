export type DashboardTab = {
  value: string;
  label: string;
  count?: number;
};

export const DASHBOARD = {
  title: "Sales Overview",
  description: "Revenue, orders, and customer performance across all channels",
  owner: "Priya Nandan",
};

export const BREADCRUMBS = [{ label: "Dashboards", href: "#" }];

export const DATE_RANGES = [
  "Today",
  "Last 7 days",
  "Last 30 days",
  "Last 90 days",
  "Last 12 months",
];

export const DEFAULT_RANGE = "Last 30 days";

export const TABS: DashboardTab[] = [
  { value: "overview", label: "Overview" },
  { value: "revenue", label: "Revenue" },
  { value: "customers", label: "Customers" },
  { value: "products", label: "Products" },
  { value: "reports", label: "Reports", count: 6 },
];
