"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { cn } from "@/lib/utils";
import {
  ROOMS,
  STATUSES,
  TIME_OPTIONS,
  formatMinutes,
  type BookingDraft,
} from "@/components/shadcn-space/blocks/calendar-application-01/data";

type BookingDialogProps = {
  open: boolean;
  formKey: number;
  draft: BookingDraft;
  hasConflict: (draft: BookingDraft) => boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (draft: BookingDraft) => void;
  onDelete: (id: string) => void;
};

const BookingForm = ({
  draft,
  hasConflict,
  onOpenChange,
  onSave,
  onDelete,
}: Omit<BookingDialogProps, "open" | "formKey">) => {
  const [values, setValues] = useState<BookingDraft>(draft);
  const [showErrors, setShowErrors] = useState(false);
  const isEdit = Boolean(draft.id);

  const set = <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  const errors = {
    title: showErrors && !values.title.trim() ? "Add a title" : undefined,
    time:
      values.end <= values.start
        ? "End time must be after the start time"
        : hasConflict(values)
          ? "This room is already booked for that time"
          : undefined,
  };

  const save = () => {
    if (!values.title.trim() || errors.time) {
      setShowErrors(true);
      return;
    }
    onSave({ ...values, title: values.title.trim() });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>{isEdit ? "Edit booking" : "New booking"}</DialogTitle>
        <DialogDescription>
          Pick a room and a time. Overlapping bookings are not allowed.
        </DialogDescription>
      </DialogHeader>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
        className="flex flex-col gap-4"
      >
        <Field data-invalid={Boolean(errors.title)}>
          <FieldLabel htmlFor="bk-title">
            Title <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="bk-title"
            value={values.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Team sync"
            aria-invalid={Boolean(errors.title)}
            autoFocus
          />
          {errors.title && <FieldError>{errors.title}</FieldError>}
        </Field>

        <div className="grid gap-3 sm:grid-cols-3">
          <Field>
            <FieldLabel htmlFor="bk-room">Room</FieldLabel>
            <NativeSelect
              id="bk-room"
              value={values.roomId}
              onChange={(e) => set("roomId", e.target.value)}
              className="w-full"
            >
              {ROOMS.map((r) => (
                <NativeSelectOption key={r.id} value={r.id}>
                  {r.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="bk-start">Start</FieldLabel>
            <NativeSelect
              id="bk-start"
              value={values.start}
              onChange={(e) => {
                const start = Number(e.target.value);
                const length = Math.max(values.end - values.start, 30);
                setValues((v) => ({
                  ...v,
                  start,
                  end: Math.min(start + length, TIME_OPTIONS[TIME_OPTIONS.length - 1]),
                }));
              }}
              className="w-full"
            >
              {TIME_OPTIONS.slice(0, -1).map((m) => (
                <NativeSelectOption key={m} value={m}>
                  {formatMinutes(m)}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <Field data-invalid={Boolean(errors.time)}>
            <FieldLabel htmlFor="bk-end">End</FieldLabel>
            <NativeSelect
              id="bk-end"
              value={values.end}
              onChange={(e) => set("end", Number(e.target.value))}
              aria-invalid={Boolean(errors.time)}
              className="w-full"
            >
              {TIME_OPTIONS.slice(1).map((m) => (
                <NativeSelectOption key={m} value={m}>
                  {formatMinutes(m)}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
        </div>
        {errors.time && <FieldError>{errors.time}</FieldError>}

        <Field>
          <FieldLabel>Status</FieldLabel>
          <div role="radiogroup" aria-label="Status" className="flex flex-wrap gap-1.5">
            {STATUSES.map((s) => {
              const active = values.status === s.id;
              return (
                <Button
                  key={s.id}
                  type="button"
                  variant="outline"
                  size="sm"
                  role="radio"
                  aria-checked={active}
                  onClick={() => set("status", s.id)}
                  className={cn(
                    "gap-1.5 hover:cursor-pointer",
                    active && "border-primary bg-primary/5",
                  )}
                >
                  <span className={cn("size-2 rounded-full", s.dot)} />
                  {s.label}
                </Button>
              );
            })}
          </div>
        </Field>

        <DialogFooter className="gap-2 sm:justify-between">
          {isEdit && draft.id ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => draft.id && onDelete(draft.id)}
              className="gap-1.5 text-destructive hover:cursor-pointer hover:text-destructive"
            >
              <Trash2 className="size-4" />
              Delete
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="hover:cursor-pointer"
            >
              Cancel
            </Button>
            <Button type="submit" className="hover:cursor-pointer">
              {isEdit ? "Save changes" : "Book room"}
            </Button>
          </div>
        </DialogFooter>
      </form>
    </>
  );
};

export default function BookingDialog({
  open,
  formKey,
  draft,
  hasConflict,
  onOpenChange,
  onSave,
  onDelete,
}: BookingDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <BookingForm
          key={formKey}
          draft={draft}
          hasConflict={hasConflict}
          onOpenChange={onOpenChange}
          onSave={onSave}
          onDelete={onDelete}
        />
      </DialogContent>
    </Dialog>
  );
}
