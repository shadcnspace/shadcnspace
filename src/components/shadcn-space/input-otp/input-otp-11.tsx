"use client";

import { useEffect, useState } from "react";
import { CircleCheckIcon, CircleXIcon } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

const DEMO_CODE = "246810";

type Status = "idle" | "checking" | "success" | "error";

export default function InputOtp11() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (code.length < 6) return;
    setStatus("checking");
    const timer = setTimeout(() => {
      setStatus(code === DEMO_CODE ? "success" : "error");
    }, 900);
    return () => clearTimeout(timer);
  }, [code]);

  const handleChange = (next: string) => {
    setCode(next);
    if (next.length < 6) setStatus("idle");
  };

  const slotClassName = cn(
    "size-10 text-base font-medium transition-colors",
    status === "success" && "border-teal-400 text-teal-400",
    status === "error" && "border-destructive text-destructive",
  );

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-foreground text-sm font-medium">Two step verification</p>
        <p className="text-muted-foreground text-xs">
          Enter the code from your authenticator app. Try {DEMO_CODE}.
        </p>
      </div>

      <InputOTP
        maxLength={6}
        value={code}
        onChange={handleChange}
        disabled={status === "checking" || status === "success"}
        aria-label="Authenticator code"
        aria-invalid={status === "error"}
      >
        <InputOTPGroup>
          {[0, 1, 2].map((index) => (
            <InputOTPSlot key={index} index={index} className={slotClassName} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} className={slotClassName} />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <div className="flex h-5 items-center gap-1.5 text-sm" aria-live="polite">
        {status === "checking" && (
          <>
            <Spinner className="text-muted-foreground size-4" />
            <span className="text-muted-foreground">Checking code</span>
          </>
        )}
        {status === "success" && (
          <>
            <CircleCheckIcon className="size-4 text-teal-400" />
            <span className="text-foreground">Device verified</span>
          </>
        )}
        {status === "error" && (
          <>
            <CircleXIcon className="text-destructive size-4" />
            <span className="text-destructive">That code did not match</span>
          </>
        )}
      </div>
    </div>
  );
}
