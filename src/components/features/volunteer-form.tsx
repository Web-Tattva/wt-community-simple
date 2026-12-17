"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { Field } from "@/components/forms/fields";
import { Button, Card, CardContent, Icon } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { VolunteerFormInput, VolunteerFormValues } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import type { UiStrings } from "@/lib/schema";

type VolunteerFormProps = {
  title: string;
  subtitle: string;
  roles: string[];
  availabilityOptions: string[];
  areas: string[];
  ui: UiStrings["volunteer"];
  formUi: UiStrings["form"];
  endpoint: string;
};

export function VolunteerForm({
  title,
  subtitle,
  roles,
  availabilityOptions,
  areas,
  ui,
  formUi,
  endpoint,
}: VolunteerFormProps) {
  const [refCode, setRefCode] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormInput, unknown, VolunteerFormValues>({
    resolver: lazyZodResolver<VolunteerFormInput, VolunteerFormValues>("volunteer"),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      area: areas[0] ?? "",
      role: roles[0] ?? "",
      availability: availabilityOptions[0] ?? "",
      message: "",
      consent: false,
      company: "",
    },
  });

  const errorText = (code?: string) => {
    if (!code) return undefined;
    return formUi.errors[code as keyof typeof formUi.errors] ?? formUi.errors.required;
  };

  async function onSubmit(values: VolunteerFormValues) {
    setSubmitError(null);
    const res = await submitForm("volunteer", values, endpoint);
    if (!res.ok) {
      setSubmitError(formUi.errorMessage);
      return;
    }
    setRefCode(res.reference);
    reset();
  }

  if (refCode) {
    return (
      <Card className="mx-auto max-w-2xl border-primary/30 bg-surface">
        <CardContent className="space-y-4 p-8 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
            <Icon name="circle-check" className="size-7" />
          </div>
          <h2 className="font-heading text-2xl font-bold">{ui.successTitle}</h2>
          <p className="text-muted-foreground">{ui.successMessage}</p>
          <div className="mx-auto max-w-xs rounded-lg border bg-background p-4">
            <p className="text-xs text-muted-foreground">{ui.refLabel}</p>
            <p className="font-heading text-xl font-bold text-primary">{refCode}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-3xl">
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("company")} />

          <div>
            <h2 className="font-heading text-2xl font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="vol-name" label={formUi.labels.name} error={errorText(errors.name?.message)}>
              <Input id="vol-name" placeholder={formUi.placeholders.name} {...register("name")} className="h-11" />
            </Field>
            <Field id="vol-phone" label={formUi.labels.phone} error={errorText(errors.phone?.message)}>
              <Input id="vol-phone" type="tel" placeholder={formUi.placeholders.phone} {...register("phone")} className="h-11" />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="vol-email" label={formUi.labels.email} error={errorText(errors.email?.message)}>
              <Input id="vol-email" type="email" placeholder={formUi.placeholders.email} {...register("email")} className="h-11" />
            </Field>
            <Field id="vol-area" label={ui.areaLabel} error={errorText(errors.area?.message)}>
              <select
                id="vol-area"
                {...register("area")}
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="vol-role" label={ui.roleLabel} error={errorText(errors.role?.message)}>
              <select
                id="vol-role"
                {...register("role")}
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="vol-avail" label={ui.availabilityLabel} error={errorText(errors.availability?.message)}>
              <select
                id="vol-avail"
                {...register("availability")}
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {availabilityOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field id="vol-msg" label={`${formUi.labels.message} (${formUi.optional})`} error={errorText(errors.message?.message)}>
            <Textarea id="vol-msg" rows={3} placeholder={formUi.placeholders.message} {...register("message")} />
          </Field>

          <div className="space-y-1">
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input type="checkbox" {...register("consent")} className="mt-0.5 size-4 accent-primary" />
              <span>{formUi.labels.consent}</span>
            </label>
            {errors.consent?.message ? (
              <p role="alert" className="text-xs text-destructive">
                {errorText(errors.consent.message)}
              </p>
            ) : null}
          </div>

          {submitError ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {submitError}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="h-12 w-full sm:w-auto" disabled={isSubmitting}>
            {isSubmitting ? ui.submittingLabel : ui.submitLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
