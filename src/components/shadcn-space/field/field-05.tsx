"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

const BIO_LIMIT = 160;
const TAKEN = ["admin", "alex", "team"];

export default function Field05() {
  const [username, setUsername] = useState("alexmorgan");
  const [bio, setBio] = useState("Product designer building calm interfaces for busy teams.");

  const isTaken = TAKEN.includes(username.toLowerCase());
  const isShort = username.length > 0 && username.length < 3;
  const invalid = isTaken || isShort;

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="bg-background w-full max-w-lg rounded-xl border border-border p-6"
    >
      <FieldSet>
        <FieldLegend>Public profile</FieldLegend>
        <FieldDescription>This is how other people see you on the site.</FieldDescription>
        <FieldGroup>
          <div className="flex items-center gap-4">
            <Avatar className="size-14">
              <AvatarFallback className="bg-blue-500/15 text-blue-500 text-base font-semibold">
                AM
              </AvatarFallback>
            </Avatar>
            <div className="flex gap-2">
              <Button type="button" variant="outline" size="sm" className="cursor-pointer">
                Upload photo
              </Button>
              <Button type="button" variant="ghost" size="sm" className="text-muted-foreground cursor-pointer">
                Remove
              </Button>
            </div>
          </div>

          <FieldSeparator />

          <Field>
            <FieldLabel htmlFor="field-05-name">Display name</FieldLabel>
            <Input id="field-05-name" defaultValue="Alex Morgan" autoComplete="name" />
          </Field>

          <Field data-invalid={invalid}>
            <FieldLabel htmlFor="field-05-username">Username</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>acme.co/</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id="field-05-username"
                value={username}
                aria-invalid={invalid}
                onChange={(event) =>
                  setUsername(event.target.value.replace(/[^a-zA-Z0-9_]/g, ""))
                }
              />
              {!invalid && username && (
                <InputGroupAddon align="inline-end">
                  <CheckIcon className="text-teal-400" aria-label="Available" />
                </InputGroupAddon>
              )}
            </InputGroup>
            {isTaken && <FieldError>That username is already taken.</FieldError>}
            {isShort && <FieldError>Use at least 3 characters.</FieldError>}
            {!invalid && (
              <FieldDescription>Letters, numbers, and underscores only.</FieldDescription>
            )}
          </Field>

          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="field-05-bio">Bio</FieldLabel>
              <span className="text-muted-foreground text-xs tabular-nums">
                {bio.length}/{BIO_LIMIT}
              </span>
            </div>
            <Textarea
              id="field-05-bio"
              value={bio}
              maxLength={BIO_LIMIT}
              onChange={(event) => setBio(event.target.value)}
              className="min-h-20 resize-none"
            />
          </Field>

          <Field orientation="horizontal" className="justify-end">
            <Button type="button" variant="outline" className="cursor-pointer">
              Cancel
            </Button>
            <Button type="submit" disabled={invalid} className="cursor-pointer">
              Save profile
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
