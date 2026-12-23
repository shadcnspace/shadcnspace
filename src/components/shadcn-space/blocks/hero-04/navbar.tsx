"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ConciergeBell, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export type NavLinkItem = {
  name: string;
  href: string;
};

type NavbarProps = {
  navData: NavLinkItem[];
  onBook: () => void;
};

// A floating glass pill, centred above the view
const Navbar = ({ navData, onBook }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(navData[0]?.name ?? "");

  return (
    <header className="mx-auto w-full max-w-7xl px-4 pt-3 md:px-8 md:pt-4 lg:px-16">
      <div className="flex w-full items-center justify-between gap-4 rounded-full bg-white/10 py-2 pr-1.5 pl-2 backdrop-blur-md">
        <a href="#" className="shrink-0 transition-opacity hover:opacity-80">
          <img
            src="https://images.shadcnspace.com/assets/logo/shadcnspace-logo-white.svg"
            alt="shadcnspace"
            width={147}
            height={40}
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navData.map((item) => {
            const isActive = item.name === activeItem;
            return (
              <a
                key={item.name}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveItem(item.name)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/20 hover:text-white",
                  isActive && "bg-white/20 text-white"
                )}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <Button
            onClick={onBook}
            className="group h-auto cursor-pointer gap-2 rounded-full bg-white py-1 pr-5 pl-1 text-neutral-950 hover:bg-amber-300"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-amber-300 transition-colors group-hover:bg-white">
              {/* The bell swings from its base, rests, and rings again */}
              <motion.span
                animate={{ rotate: [0, -20, 16, -12, 8, -4, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2.5 }}
                className="flex origin-bottom"
              >
                <ConciergeBell className="size-4" />
              </motion.span>
            </span>
            Reserve
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  aria-label="Open menu"
                  className="cursor-pointer rounded-full text-white hover:bg-white/10 hover:text-white md:hidden dark:hover:bg-white/10"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="gap-8 overflow-auto p-6"
            >
              <SheetHeader className="flex-row items-center justify-between p-0">
                <SheetTitle className="text-xs tracking-widest text-muted-foreground uppercase">
                  Menu
                </SheetTitle>
                <SheetClose
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Close menu"
                      className="cursor-pointer rounded-full"
                    />
                  }
                >
                  <X className="size-4" />
                </SheetClose>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navData.map((item) => {
                  const isActive = item.name === activeItem;
                  return (
                    <SheetClose
                      key={item.name}
                      nativeButton={false}
                      render={
                        <a
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setActiveItem(item.name)}
                          className={cn(
                            "rounded-lg px-3 py-2.5 text-2xl font-medium transition-colors hover:bg-muted",
                            isActive && "bg-muted"
                          )}
                        />
                      }
                    >
                      {item.name}
                    </SheetClose>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
