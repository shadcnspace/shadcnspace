import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Label07() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-07-company">
          Company name
          <span className="text-orange-400" aria-hidden>
            *
          </span>
          <span className="sr-only">(required)</span>
        </Label>
        <Input id="label-07-company" required placeholder="Acme Inc." />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="label-07-vat" className="w-full justify-between">
          VAT number
          <span className="text-muted-foreground text-xs font-normal">Optional</span>
        </Label>
        <Input
          id="label-07-vat"
          placeholder="GB123456789"
          aria-describedby="label-07-vat-hint"
        />
        <p id="label-07-vat-hint" className="text-muted-foreground text-xs">
          Add it to show on every invoice.
        </p>
      </div>
    </div>
  );
}
