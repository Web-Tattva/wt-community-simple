"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Field } from "@/components/forms/fields";
import { Button, Card, CardContent, Icon } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { RsvpFormInput, RsvpFormValues } from "@/lib/form-schemas";
import { formatInr } from "@/lib/format";
import { submitForm } from "@/lib/forms";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import type { UiStrings } from "@/lib/schema";

type EventRsvpFormProps = {
  eventSlug: string;
  entryFeeInr: number;
  ui: UiStrings["rsvp"];
  formUi: UiStrings["form"];
  freeLabel: string;
  endpoint: string;
};

export function EventRsvpForm({ eventSlug, entryFeeInr, ui, formUi, freeLabel, endpoint }: EventRsvpFormProps) {
  const [passRef, setPassRef] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RsvpFormInput, unknown, RsvpFormValues>({
    resolver: lazyZodResolver<RsvpFormInput, RsvpFormValues>("rsvp"),
    defaultValues: {
      eventSlug,
      name: "",
      phone: "",
      email: "",
      seats: 1,
      notes: "",
      company: "",
    },
  });

  const seats = useWatch({ control, name: "seats" }) || 1;
  const totalInr = entryFeeInr * seats;

  const errorText = (code?: string) => {
    if (!code) return undefined;
    return formUi.errors[code as keyof typeof formUi.errors] ?? formUi.errors.required;
  };

  async function onSubmit(values: RsvpFormValues) {
    setSubmitError(null);
    const res = await submitForm("rsvp", values, endpoint);
    if (!res.ok) {
      setSubmitError(formUi.errorMessage);
      return;
    }
    setPassRef(res.reference);
  }

  if (passRef) {
    return (
      <Card className="border-primary/30 bg-surface">
        <CardContent className="space-y-4 p-6 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
            <Icon name="circle-check" className="size-7" />
          </div>
          <h3 className="font-heading text-xl font-bold">{ui.successTitle}</h3>
          <p className="text-sm text-muted-foreground">{ui.successMessage}</p>
          <div className="rounded-lg border bg-background p-3">
            <p className="text-xs text-muted-foreground">{ui.passLabel}</p>
            <p className="font-heading text-lg font-bold text-primary">{passRef}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("company")} />
          <input type="hidden" {...register("eventSlug")} />

          <div>
            <h3 className="font-heading text-xl font-semibold">{ui.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{ui.subtitle}</p>
          </div>

          <Field id="rsvp-name" label={formUi.labels.name} error={errorText(errors.name?.message)}>
            <Input id="rsvp-name" placeholder={formUi.placeholders.name} {...register("name")} className="h-11" />
          </Field>

          <Field id="rsvp-phone" label={formUi.labels.phone} error={errorText(errors.phone?.message)}>
            <Input id="rsvp-phone" type="tel" placeholder={formUi.placeholders.phone} {...register("phone")} className="h-11" />
          </Field>

          <Field id="rsvp-email" label={`${formUi.labels.email} (${formUi.optional})`} error={errorText(errors.email?.message)}>
            <Input id="rsvp-email" type="email" placeholder={formUi.placeholders.email} {...register("email")} className="h-11" />
          </Field>

          <Field id="rsvp-seats" label={ui.seatsLabel} error={errorText(errors.seats?.message)}>
            <select
              id="rsvp-seats"
              {...register("seats", { valueAsNumber: true })}
              className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </Field>

          <Field id="rsvp-notes" label={ui.notesLabel} error={errorText(errors.notes?.message)}>
            <Textarea id="rsvp-notes" rows={2} placeholder={ui.notesPlaceholder} {...register("notes")} />
          </Field>

          <div className="flex items-center justify-between rounded-md bg-surface px-3 py-2 text-sm">
            <span className="text-muted-foreground">{ui.totalLabel}</span>
            <span className="font-heading font-bold text-primary">
              {totalInr === 0 ? freeLabel : formatInr(totalInr)}
            </span>
          </div>

          {submitError ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {submitError}
            </p>
          ) : null}

          <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
            {isSubmitting ? ui.submittingLabel : ui.submitLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
