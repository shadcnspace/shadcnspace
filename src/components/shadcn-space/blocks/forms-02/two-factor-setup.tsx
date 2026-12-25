"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  KeyRound,
  Loader2,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  ShieldOff,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

type Method = "app" | "sms";
type Step = 1 | 2 | 3 | 4;

const STEPS = ["Choose method", "Connect", "Verify", "Recovery codes"];
const SECRET_KEY = "JBSW Y3DP EHPK 3PXP";

const makeRecoveryCodes = () =>
  Array.from({ length: 10 }, () =>
    `${Math.random().toString(36).slice(2, 7)}-${Math.random().toString(36).slice(2, 7)}`.toUpperCase(),
  );

// Decorative QR-style pattern for the demo. Replace with a real QR code
// generated from your otpauth:// URI (e.g. with the "qrcode" package).
function QrPattern({ seed }: { seed: string }) {
  const size = 25;
  const cells = useMemo(() => {
    let h = 0;
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const out: [number, number][] = [];
    const inFinder = (x: number, y: number) =>
      (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (inFinder(x, y)) continue;
        h = (h * 1103515245 + 12345) >>> 0;
        if ((h >>> 16) % 2 === 0) out.push([x, y]);
      }
    }
    return out;
  }, [seed]);

  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} fill="currentColor" />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="white" />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="currentColor" />
    </g>
  );

  return (
    <svg
      viewBox={`-1 -1 ${size + 2} ${size + 2}`}
      className="size-40 rounded-lg bg-white p-2 text-black"
      role="img"
      aria-label="QR code to scan with your authenticator app"
      shapeRendering="crispEdges"
    >
      {cells.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill="currentColor"
        />
      ))}
      {finder(0, 0)}
      {finder(size - 7, 0)}
      {finder(0, size - 7)}
    </svg>
  );
}

const TwoFactorSetup = () => {
  const [enabled, setEnabled] = useState(false);
  const [settingUp, setSettingUp] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [method, setMethod] = useState<Method>("app");
  const [phone, setPhone] = useState("");
  const [smsSent, setSmsSent] = useState(false);
  const [code, setCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [codeError, setCodeError] = useState(false);
  const [codes, setCodes] = useState<string[]>([]);
  const [savedCodes, setSavedCodes] = useState(false);
  const [codesRemaining, setCodesRemaining] = useState(10);
  const [disableOpen, setDisableOpen] = useState(false);

  const phoneValid = /^\+?[\d\s-]{8,}$/.test(phone.trim());

  const startSetup = () => {
    setSettingUp(true);
    setStep(1);
    setMethod("app");
    setPhone("");
    setSmsSent(false);
    setCode("");
    setCodeError(false);
    setSavedCodes(false);
  };

  const cancelSetup = () => setSettingUp(false);

  const verify = () => {
    if (code.length !== 6) return;
    setVerifying(true);
    setCodeError(false);
    // Simulated check; replace with your API call. "000000" shows the error state.
    setTimeout(() => {
      setVerifying(false);
      if (code === "000000") {
        setCodeError(true);
        return;
      }
      setCodes(makeRecoveryCodes());
      setStep(4);
    }, 1000);
  };

  const finish = () => {
    setEnabled(true);
    setSettingUp(false);
    setCodesRemaining(10);
    toast.success("Two-factor authentication enabled");
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    toast.success(`${label} copied`);
  };

  const downloadCodes = () => {
    const blob = new Blob([`Recovery codes\n\n${codes.join("\n")}\n`], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "recovery-codes.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  const regenerate = () => {
    setCodes(makeRecoveryCodes());
    setCodesRemaining(10);
    toast.success("New recovery codes generated. Old codes no longer work.");
  };

  const disable2fa = () => {
    setEnabled(false);
    setDisableOpen(false);
    toast.warning("Two-factor authentication disabled");
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <Toaster />
      <Card className="gap-0">
        <CardHeader className="border-border flex flex-row items-start justify-between gap-4 border-b">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-base font-medium">
              Two-Factor Authentication
            </CardTitle>
            <CardDescription>
              Add a second step to sign-in so a stolen password isn&apos;t
              enough.
            </CardDescription>
          </div>
          {enabled ? (
            <Badge
              variant="outline"
              className="border-chart-2/30 bg-chart-2/10 text-chart-2 gap-1"
            >
              <ShieldCheck className="size-3" />
              Enabled
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1">
              <ShieldOff className="size-3" />
              Off
            </Badge>
          )}
        </CardHeader>

        {/* ---------- Not set up ---------- */}
        {!enabled && !settingUp && (
          <CardContent className="flex flex-col items-start gap-4 py-6">
            <div className="bg-muted/50 flex w-full items-start gap-3 rounded-lg border p-4">
              <ShieldOff className="text-muted-foreground mt-0.5 size-5 shrink-0" />
              <p className="text-muted-foreground text-sm">
                Your account is protected by a password only. Turn on two-factor
                authentication to require a code from your phone each time you
                sign in from a new device.
              </p>
            </div>
            <Button
              onClick={startSetup}
              className="hover:cursor-pointer gap-1.5"
            >
              <ShieldCheck className="size-4" />
              Set up two-factor authentication
            </Button>
          </CardContent>
        )}

        {/* ---------- Setup flow ---------- */}
        {settingUp && (
          <>
            <CardContent className="flex flex-col gap-6 py-6">
              <ol
                className="flex items-center gap-2"
                aria-label="Setup progress"
              >
                {STEPS.map((label, i) => {
                  const n = (i + 1) as Step;
                  const done = n < step;
                  const current = n === step;
                  return (
                    <li
                      key={label}
                      className="flex flex-1 items-center gap-2"
                      aria-current={current ? "step" : undefined}
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                          done &&
                            "bg-primary text-primary-foreground border-primary",
                          current && "border-primary text-primary",
                          !done && !current && "text-muted-foreground",
                        )}
                      >
                        {done ? <Check className="size-3.5" /> : n}
                      </span>
                      <span
                        className={cn(
                          "hidden text-xs sm:inline",
                          current
                            ? "text-foreground font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {label}
                      </span>
                      {i < STEPS.length - 1 && (
                        <span className="bg-border h-px flex-1" />
                      )}
                    </li>
                  );
                })}
              </ol>

              {step === 1 && (
                <RadioGroup
                  value={method}
                  onValueChange={(value) => setMethod(value as Method)}
                  aria-label="Verification method"
                  className="flex flex-col gap-3"
                >
                  {(
                    [
                      {
                        id: "app",
                        icon: Smartphone,
                        title: "Authenticator App",
                        body: "Use Google Authenticator, 1Password, Authy, or similar.",
                        tag: "Recommended",
                      },
                      {
                        id: "sms",
                        icon: MessageSquare,
                        title: "Text Message (SMS)",
                        body: "Get a code by text message. Less secure than an app.",
                      },
                    ] as const
                  ).map((option) => (
                    <label
                      key={option.id}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border p-4 transition-colors hover:cursor-pointer",
                        method === option.id
                          ? "border-primary ring-primary/20 ring-2"
                          : "hover:bg-muted/50",
                      )}
                    >
                      <option.icon className="mt-0.5 size-5 shrink-0" />
                      <span className="flex flex-1 flex-col gap-0.5">
                        <span className="flex items-center gap-2 text-sm font-medium">
                          {option.title}
                          {"tag" in option && (
                            <Badge variant="secondary">{option.tag}</Badge>
                          )}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {option.body}
                        </span>
                      </span>
                      <RadioGroupItem value={option.id} className="mt-1" />
                    </label>
                  ))}
                </RadioGroup>
              )}

              {step === 2 && method === "app" && (
                <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                  <QrPattern seed={SECRET_KEY} />
                  <div className="flex flex-col gap-3">
                    <p className="text-sm">
                      Scan this QR code with your authenticator app. It will add
                      an entry and show a 6-digit code that changes every 30
                      seconds.
                    </p>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-muted-foreground text-xs">
                        Can&apos;t scan? Enter this key manually:
                      </span>
                      <div className="flex items-center gap-2">
                        <code className="bg-muted rounded-md px-2.5 py-1.5 font-mono text-sm tracking-wider">
                          {SECRET_KEY}
                        </code>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Copy setup key"
                          onClick={() =>
                            copyText(SECRET_KEY.replace(/\s/g, ""), "Setup key")
                          }
                          className="hover:cursor-pointer"
                        >
                          <Copy className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && method === "sms" && (
                <div className="flex flex-col gap-3">
                  <Field className="gap-1.5">
                    <FieldLabel htmlFor="tfa-phone">Mobile number</FieldLabel>
                    <div className="flex gap-2">
                      <Input
                        id="tfa-phone"
                        type="tel"
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value);
                          setSmsSent(false);
                        }}
                        placeholder="+1 555 123 4567"
                        aria-invalid={phone.length > 0 && !phoneValid}
                      />
                      <Button
                        variant="outline"
                        disabled={!phoneValid}
                        onClick={() => {
                          setSmsSent(true);
                          toast.success(`Code sent to ${phone}`);
                        }}
                        className="shrink-0 hover:cursor-pointer"
                      >
                        {smsSent ? "Resend code" : "Send code"}
                      </Button>
                    </div>
                  </Field>
                  <p className="text-muted-foreground text-xs">
                    Standard message rates may apply. We&apos;ll only text you
                    when you sign in.
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center gap-3 text-center">
                  <KeyRound className="text-muted-foreground size-6" />
                  <Label htmlFor="tfa-code" className="text-sm font-medium">
                    Enter the 6-digit code from your{" "}
                    {method === "app" ? "authenticator app" : "text message"}
                  </Label>
                  <InputOTP
                    id="tfa-code"
                    maxLength={6}
                    value={code}
                    onChange={(value) => {
                      setCode(value);
                      setCodeError(false);
                    }}
                    disabled={verifying}
                    aria-invalid={codeError}
                  >
                    <InputOTPGroup>
                      {Array.from({ length: 6 }).map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className={cn(codeError && "border-destructive")}
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  <p
                    aria-live="polite"
                    className={cn(
                      "text-xs",
                      codeError ? "text-destructive" : "text-muted-foreground",
                    )}
                  >
                    {codeError
                      ? "That code didn't work. Check your app and try again."
                      : "Codes refresh every 30 seconds."}
                  </p>
                </div>
              )}

              {step === 4 && (
                <div className="flex flex-col gap-4">
                  <p className="text-sm">
                    Save these recovery codes somewhere safe. Each code can be
                    used once to sign in if you lose access to your{" "}
                    {method === "app" ? "authenticator app" : "phone"}.
                  </p>
                  <ul className="bg-muted/50 grid grid-cols-2 gap-x-6 gap-y-2 rounded-lg border p-4 font-mono text-sm">
                    {codes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        copyText(codes.join("\n"), "Recovery codes")
                      }
                      className="hover:cursor-pointer gap-1.5"
                    >
                      <Copy className="size-3.5" />
                      Copy all
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={downloadCodes}
                      className="hover:cursor-pointer gap-1.5"
                    >
                      <Download className="size-3.5" />
                      Download .txt
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="tfa-saved"
                      checked={savedCodes}
                      onCheckedChange={(value) => setSavedCodes(value)}
                      className="hover:cursor-pointer"
                    />
                    <Label
                      htmlFor="tfa-saved"
                      className="hover:cursor-pointer text-sm font-normal"
                    >
                      I&apos;ve saved my recovery codes
                    </Label>
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex justify-between gap-3 border-t">
              <Button
                variant="ghost"
                onClick={() =>
                  step === 1 || step === 4
                    ? cancelSetup()
                    : setStep((step - 1) as Step)
                }
                disabled={verifying || step === 4}
                className="hover:cursor-pointer"
              >
                {step === 1 ? "Cancel" : "Back"}
              </Button>
              {step === 1 && (
                <Button
                  onClick={() => setStep(2)}
                  className="hover:cursor-pointer"
                >
                  Continue
                </Button>
              )}
              {step === 2 && (
                <Button
                  onClick={() => setStep(3)}
                  disabled={method === "sms" && !smsSent}
                  className="hover:cursor-pointer"
                >
                  {method === "app" ? "I've scanned the code" : "Enter code"}
                </Button>
              )}
              {step === 3 && (
                <Button
                  onClick={verify}
                  disabled={code.length !== 6 || verifying}
                  className="hover:cursor-pointer gap-1.5"
                >
                  {verifying && <Loader2 className="size-4 animate-spin" />}
                  {verifying ? "Verifying..." : "Verify"}
                </Button>
              )}
              {step === 4 && (
                <Button
                  onClick={finish}
                  disabled={!savedCodes}
                  className="hover:cursor-pointer"
                >
                  Finish setup
                </Button>
              )}
            </CardFooter>
          </>
        )}

        {/* ---------- Enabled ---------- */}
        {enabled && !settingUp && (
          <CardContent className="flex flex-col divide-y py-0">
            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex items-start gap-3">
                {method === "app" ? (
                  <Smartphone className="text-muted-foreground mt-0.5 size-5" />
                ) : (
                  <MessageSquare className="text-muted-foreground mt-0.5 size-5" />
                )}
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">
                    {method === "app"
                      ? "Authenticator app"
                      : "Text message (SMS)"}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {method === "app"
                      ? "Added just now"
                      : `Codes sent to ${phone}`}
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={startSetup}
                className="hover:cursor-pointer"
              >
                Change method
              </Button>
            </div>
            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex items-start gap-3">
                <KeyRound className="text-muted-foreground mt-0.5 size-5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">Recovery codes</span>
                  <span className="text-muted-foreground text-xs">
                    {codesRemaining} of 10 codes remaining
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={downloadCodes}
                  className="hover:cursor-pointer gap-1.5"
                >
                  <Download className="size-3.5" />
                  Download
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={regenerate}
                  className="hover:cursor-pointer gap-1.5"
                >
                  <RefreshCw className="size-3.5" />
                  Regenerate
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">
                  Turn off two-factor authentication
                </span>
                <span className="text-muted-foreground text-xs">
                  Your account will be protected by password only.
                </span>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDisableOpen(true)}
                className="hover:cursor-pointer"
              >
                Disable
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      <AlertDialog open={disableOpen} onOpenChange={setDisableOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Turn Off Two-Factor Authentication?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Anyone with your password will be able to sign in. Your recovery
              codes will stop working.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="hover:cursor-pointer">
              Keep it on
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={disable2fa}
              className="hover:cursor-pointer"
            >
              Turn off
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default TwoFactorSetup;
