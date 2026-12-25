import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const statusTone: Record<string, string> = {
  Paid: "bg-teal-400/15 text-teal-400",
  Pending: "bg-amber-300/20 text-amber-300",
  Overdue: "bg-orange-400/15 text-orange-400",
};

const invoices = Array.from({ length: 14 }, (_, index) => {
  const statuses = ["Paid", "Pending", "Paid", "Overdue", "Paid"];
  const clients = ["Acme Inc", "Orbit Labs", "Northwind", "Globex", "Initech", "Umbrella"];
  return {
    id: `INV-${String(2041 + index)}`,
    client: clients[index % clients.length],
    issued: `${(index % 28) + 1} Oct 2026`,
    due: `${(index % 28) + 1} Nov 2026`,
    method: index % 2 ? "Bank transfer" : "Card",
    amount: (480 + index * 137.5).toLocaleString(undefined, { style: "currency", currency: "USD" }),
    status: statuses[index % statuses.length],
  };
});

const columns = ["Invoice", "Client", "Issued", "Due", "Method", "Status", "Amount"];

export default function ScrollArea07() {
  return (
    <ScrollArea className="bg-background h-80 w-full max-w-xl rounded-xl border border-border">
      <table className="w-max min-w-full text-sm">
        <thead className="bg-muted sticky top-0 z-10">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={cn(
                  "text-muted-foreground px-4 py-2.5 text-left text-xs font-medium whitespace-nowrap",
                  column === "Amount" && "text-right",
                )}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {invoices.map((invoice) => (
            <tr key={invoice.id} className="hover:bg-muted/40">
              <td className="text-foreground px-4 py-2.5 font-mono text-xs whitespace-nowrap">{invoice.id}</td>
              <td className="text-foreground px-4 py-2.5 whitespace-nowrap">{invoice.client}</td>
              <td className="text-muted-foreground px-4 py-2.5 whitespace-nowrap">{invoice.issued}</td>
              <td className="text-muted-foreground px-4 py-2.5 whitespace-nowrap">{invoice.due}</td>
              <td className="text-muted-foreground px-4 py-2.5 whitespace-nowrap">{invoice.method}</td>
              <td className="px-4 py-2.5">
                <Badge className={cn("font-medium", statusTone[invoice.status])}>{invoice.status}</Badge>
              </td>
              <td className="text-foreground px-4 py-2.5 text-right font-medium whitespace-nowrap tabular-nums">
                {invoice.amount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
