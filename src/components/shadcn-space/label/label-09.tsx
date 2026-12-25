import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Label09() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-09-email">Work email</Label>
        <Input id="label-09-email" type="email" autoComplete="email" placeholder="you@company.com" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="label-09-password">Password</Label>
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground text-xs font-medium underline-offset-4 transition-colors hover:underline"
          >
            Forgot password?
          </a>
        </div>
        <Input id="label-09-password" type="password" autoComplete="current-password" />
      </div>
    </div>
  );
}
