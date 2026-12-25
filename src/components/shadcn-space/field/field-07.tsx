"use client";

import { useState } from "react";
import { CreditCardIcon, LockIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const formatCard = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
};

export default function Field07() {
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="bg-background w-full max-w-md rounded-xl border border-border p-6"
    >
      <FieldSet>
        <FieldLegend>Payment details</FieldLegend>
        <FieldDescription>Your card is charged when the trial ends.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-07-name">Name on card</FieldLabel>
            <Input id="field-07-name" autoComplete="cc-name" placeholder="Alex Morgan" />
          </Field>

          <Field>
            <FieldLabel htmlFor="field-07-card">Card number</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <CreditCardIcon />
              </InputGroupAddon>
              <InputGroupInput
                id="field-07-card"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 1234 1234 1234"
                value={card}
                onChange={(event) => setCard(formatCard(event.target.value))}
                className="tabular-nums"
              />
            </InputGroup>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="field-07-expiry">Expiry</FieldLabel>
              <Input
                id="field-07-expiry"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM / YY"
                value={expiry}
                onChange={(event) => setExpiry(formatExpiry(event.target.value))}
                className="tabular-nums"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-07-cvc">CVC</FieldLabel>
              <Input
                id="field-07-cvc"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                value={cvc}
                onChange={(event) =>
                  setCvc(event.target.value.replace(/\D/g, "").slice(0, 4))
                }
                className="tabular-nums"
              />
            </Field>
          </div>

          <Field orientation="horizontal">
            <Checkbox id="field-07-save" defaultChecked />
            <FieldLabel htmlFor="field-07-save" className="font-normal">
              Save this card for future payments
            </FieldLabel>
          </Field>

          <Button type="submit" className="w-full cursor-pointer">
            <LockIcon />
            Pay $48.00
          </Button>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
