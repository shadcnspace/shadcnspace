"use client";

import { useContext, useState } from "react";
import { OTPInputContext } from "input-otp";
import { EyeIcon, EyeOffIcon, LockKeyholeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";

function PinSlot({ index, reveal }: { index: number; reveal: boolean }) {
  const context = useContext(OTPInputContext);
  const { char, isActive, hasFakeCaret } = context?.slots[index] ?? {};

  return (
    <div
      className={cn(
        "border-input bg-background relative flex size-12 items-center justify-center rounded-xl border text-lg font-semibold transition-colors",
        isActive && "border-ring ring-ring/50 ring-3",
        char && "border-foreground/30",
      )}
    >
      {char ? (
        reveal ? (
          char
        ) : (
          <span className="bg-foreground size-2.5 rounded-full" />
        )
      ) : null}
      {hasFakeCaret && (
        <span className="animate-caret-blink bg-foreground absolute h-5 w-px" />
      )}
    </div>
  );
}

export default function InputOtp12() {
  const [pin, setPin] = useState("");
  const [reveal, setReveal] = useState(false);

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="bg-amber-300/20 text-amber-300 flex size-10 items-center justify-center rounded-full">
          <LockKeyholeIcon className="size-4" />
        </span>
        <p className="text-foreground text-sm font-medium">Enter your PIN</p>
      </div>

      <div className="flex items-center gap-2">
        <InputOTP
          maxLength={4}
          value={pin}
          onChange={setPin}
          inputMode="numeric"
          pattern="^[0-9]*$"
          aria-label="PIN"
        >
          <InputOTPGroup className="gap-2">
            {[0, 1, 2, 3].map((index) => (
              <PinSlot key={index} index={index} reveal={reveal} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setReveal((value) => !value)}
          aria-label={reveal ? "Hide PIN" : "Show PIN"}
          aria-pressed={reveal}
          className="text-muted-foreground cursor-pointer"
        >
          {reveal ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      </div>

      <Button className="w-full cursor-pointer" disabled={pin.length < 4}>
        Unlock
      </Button>
    </div>
  );
}
