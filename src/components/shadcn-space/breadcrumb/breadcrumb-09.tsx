"use client";

import { Fragment, useState } from "react";
import { CheckIcon, ChevronRightIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = ["Cart", "Shipping", "Payment", "Review"];

export default function Breadcrumb09() {
  const [current, setCurrent] = useState(2);

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Breadcrumb aria-label="Checkout steps">
        <BreadcrumbList className="gap-2 sm:gap-2">
          {steps.map((step, index) => {
            const done = index < current;
            const active = index === current;
            return (
              <Fragment key={step}>
                <BreadcrumbItem>
                  <button
                    type="button"
                    disabled={index > current}
                    onClick={() => setCurrent(index)}
                    aria-current={active ? "step" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-md text-sm transition-colors",
                      done && "text-foreground hover:text-blue-500 cursor-pointer",
                      active && "text-foreground font-medium",
                      index > current && "text-muted-foreground cursor-not-allowed",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-5 items-center justify-center rounded-full text-xs font-medium",
                        done && "bg-teal-400 text-white",
                        active && "bg-blue-500 text-white",
                        index > current && "border-border border",
                      )}
                    >
                      {done ? <CheckIcon className="size-3" /> : index + 1}
                    </span>
                    {step}
                  </button>
                </BreadcrumbItem>
                {index < steps.length - 1 && (
                  <BreadcrumbSeparator>
                    <ChevronRightIcon />
                  </BreadcrumbSeparator>
                )}
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex justify-between">
        <Button
          variant="outline"
          disabled={current === 0}
          onClick={() => setCurrent((value) => value - 1)}
          className="cursor-pointer"
        >
          Back
        </Button>
        <Button
          disabled={current === steps.length - 1}
          onClick={() => setCurrent((value) => value + 1)}
          className="cursor-pointer"
        >
          Continue to {steps[Math.min(current + 1, steps.length - 1)]}
        </Button>
      </div>
    </div>
  );
}
