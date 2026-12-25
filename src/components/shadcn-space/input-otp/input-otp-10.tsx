"use client";

import { useEffect, useState } from "react";
import { MailIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const RESEND_SECONDS = 30;

export default function InputOtp10() {
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const resend = () => {
    setCode("");
    setSeconds(RESEND_SECONDS);
  };

  return (
    <div className="bg-background flex w-full max-w-sm flex-col items-center gap-5 rounded-xl border border-border p-6 text-center">
      <span className="bg-blue-500/10 text-blue-500 flex size-11 items-center justify-center rounded-full">
        <MailIcon className="size-5" />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="text-foreground text-base font-semibold">Check your inbox</h3>
        <p className="text-muted-foreground text-sm">
          We sent a 6 digit code to{" "}
          <span className="text-foreground font-medium">alex@acme.co</span>
        </p>
      </div>

      <InputOTP
        maxLength={6}
        value={code}
        onChange={setCode}
        aria-label="Verification code"
      >
        <InputOTPGroup className="gap-2">
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="size-11 rounded-lg border text-base font-medium first:rounded-lg last:rounded-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <Button className="w-full cursor-pointer" disabled={code.length < 6}>
        Verify email
      </Button>

      <p className="text-muted-foreground text-sm" aria-live="polite">
        {seconds > 0 ? (
          <>
            Resend code in{" "}
            <span className="text-foreground font-medium tabular-nums">
              0:{String(seconds).padStart(2, "0")}
            </span>
          </>
        ) : (
          <>
            Did not get it?{" "}
            <button
              type="button"
              onClick={resend}
              className="text-foreground cursor-pointer font-medium underline-offset-4 hover:underline"
            >
              Resend code
            </button>
          </>
        )}
      </p>
    </div>
  );
}
