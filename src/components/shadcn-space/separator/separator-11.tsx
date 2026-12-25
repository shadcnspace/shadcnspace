import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function Separator11() {
  return (
    <div className="bg-background flex w-full max-w-sm flex-col gap-5 rounded-xl border border-border p-6">
      <div className="flex flex-col gap-1 text-center">
        <p className="text-foreground text-lg font-semibold">Welcome back</p>
        <p className="text-muted-foreground text-sm">Sign in to continue to your workspace</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" className="cursor-pointer">
          <img
            src="https://images.shadcnspace.com/assets/svgs/icon-google.svg"
            alt=""
            className="size-4"
          />
          Google
        </Button>
        <Button variant="outline" className="cursor-pointer">
          <img
            src="https://images.shadcnspace.com/assets/svgs/icon-github.svg"
            alt=""
            className="size-4 dark:hidden"
          />
          <img
            src="https://images.shadcnspace.com/assets/svgs/icon-github-white.svg"
            alt=""
            className="hidden size-4 dark:block"
          />
          GitHub
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-muted-foreground text-xs">or continue with email</span>
        <Separator className="flex-1" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="separator-11-email">Email</Label>
        <Input id="separator-11-email" type="email" autoComplete="email" placeholder="you@company.com" />
      </div>
      <Button className="cursor-pointer">Send magic link</Button>
    </div>
  );
}
