"use client";

import { useState } from "react";
import { Snowflake, X } from "lucide-react";
import Logo from "@/assets/logo/logo";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type NavLinkItem = {
  name: string;
  href: string;
};

type NavbarProps = {
  links: NavLinkItem[];
  cta: NavLinkItem;
};

const LINK =
  "group relative flex items-center rounded-full whitespace-nowrap text-foreground/70 transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

/** Logo on the left, links in a frosted capsule in the middle, one call to action on the right */
const Navbar = ({ links, cta }: NavbarProps) => {
  const [current, setCurrent] = useState<string | null>(null);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          aria-label="shadcnspace home"
          className="rounded-md transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </a>

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full border border-foreground/15 bg-foreground/10 p-1 backdrop-blur-md md:flex"
        >
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                LINK,
                "h-9 px-4 text-sm font-medium hover:bg-foreground/10",
              )}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cta.href}
            className="hidden h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-background/30 transition-colors outline-none hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring sm:flex"
          >
            {cta.name}
          </a>

          <Sheet>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "group size-11 shrink-0 cursor-pointer rounded-full border border-foreground/15 bg-foreground/15 p-0 backdrop-blur-md hover:bg-foreground/25 md:hidden",
              )}
            >
              <span aria-hidden className="flex w-5 flex-col items-end gap-1.5">
                <span className="h-0.5 w-5 rounded-full bg-foreground" />
                <span className="h-0.5 w-3 rounded-full bg-foreground transition-all duration-300 group-hover:w-5" />
              </span>
              <span className="sr-only">Menu</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="dark gap-8 overflow-auto bg-background/85 p-6 text-foreground backdrop-blur-xl"
            >
              <SheetHeader className="flex-row items-center justify-between p-0">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetClose
                  aria-label="Close menu"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon-lg" }),
                    "cursor-pointer rounded-full",
                  )}
                >
                  <X aria-hidden />
                </SheetClose>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col items-start gap-5">
                {[...links, cta].map((item) => (
                  <a
                    key={item.name}
                    aria-current={current === item.name ? "page" : undefined}
                    onClick={() => setCurrent(item.name)}
                    href={item.href}
                    className={cn(
                      LINK,
                      "text-lg hover:font-semibold aria-[current=page]:font-semibold aria-[current=page]:text-foreground",
                    )}
                  >
                    {/* opens up on hover, pushing the name along */}
                    <span
                      aria-hidden
                      className="flex w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:w-7 group-hover:opacity-100 group-focus-visible:w-7 group-focus-visible:opacity-100 group-aria-[current=page]:w-7 group-aria-[current=page]:opacity-100 motion-reduce:transition-none"
                    >
                      <Snowflake className="size-5 shrink-0 motion-safe:group-hover:animate-[spin_3s_linear_infinite]" />
                    </span>
                    {item.name}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
