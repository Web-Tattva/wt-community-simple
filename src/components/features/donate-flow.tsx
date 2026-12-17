"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Field } from "@/components/forms/fields";
import { Badge, Button, Card, CardContent, Icon } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import type { DonateFormInput, DonateFormValues } from "@/lib/form-schemas";
import { formatInr } from "@/lib/format";
import { submitForm } from "@/lib/forms";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import type { Site, UiStrings } from "@/lib/schema";

type CauseOption = { slug: string; title: string };

type DonateFlowProps = {
  causes: CauseOption[];
  presetsInr: number[];
  paymentMethods: Site["pages"]["donate"]["paymentMethods"];
  ui: UiStrings["donate"];
  formUi: UiStrings["form"];
  orgName: string;
  orgUrn: string;
  endpoint: string;
};

type ReceiptData = {
  reference: string;
  date: string;
  values: DonateFormValues;
  causeTitle: string;
};

export function DonateFlow({
  causes,
  presetsInr,
  paymentMethods,
  ui,
  formUi,
  orgName,
  orgUrn,
  endpoint,
}: DonateFlowProps) {
  const [customInput, setCustomInput] = useState("");
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DonateFormInput, unknown, DonateFormValues>({
    resolver: lazyZodResolver<DonateFormInput, DonateFormValues>("donate"),
    defaultValues: {
      cause: "general",
      frequency: "one-time",
      amount: presetsInr[1] ?? 1500,
      name: "",
      email: "",
      phone: "",
      want80g: true,
      pan: "",
      city: "",
      paymentMethod: paymentMethods[0]?.id ?? "upi",
      company: "",
    },
  });

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("cause");
    if (param && causes.some((c) => c.slug === param)) {
      setValue("cause", param);
    }
  }, [causes, setValue]);

  const frequency = useWatch({ control, name: "frequency" });
  const amount = useWatch({ control, name: "amount" });
  const want80g = useWatch({ control, name: "want80g" });
  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  const errorText = (code?: string) => {
    if (!code) return undefined;
    return formUi.errors[code as keyof typeof formUi.errors] ?? formUi.errors.required;
  };

  async function onSubmit(values: DonateFormValues) {
    setSubmitError(null);
    const res = await submitForm("donate", values, endpoint);
    if (!res.ok) {
      setSubmitError(formUi.errorMessage);
      return;
    }
    const causeTitle =
      values.cause === "general"
        ? ui.generalFundLabel
        : (causes.find((c) => c.slug === values.cause)?.title ?? ui.generalFundLabel);

    setReceipt({
      reference: res.reference,
      date: new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(
        new Date(),
      ),
      values,
      causeTitle,
    });
  }

  if (receipt) {
    return (
      <Card className="mx-auto max-w-2xl border-primary/30 shadow-md">
        <CardContent className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
            <div className="space-y-1">
              <Badge variant="secondary" className="mb-1">
                {orgName}
              </Badge>
              <h2 className="font-heading text-2xl font-bold">{ui.receiptTitle}</h2>
              <p className="text-sm text-muted-foreground">{ui.receiptSubtitle}</p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
              <Icon name="circle-check" className="size-7" />
            </div>
          </div>

          <dl className="grid gap-3 rounded-lg bg-surface p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">{ui.receiptNumberLabel}</dt>
              <dd className="font-heading text-base font-bold">{receipt.reference}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptDateLabel}</dt>
              <dd className="font-medium">{receipt.date}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptDonorLabel}</dt>
              <dd className="font-medium">{receipt.values.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptPanLabel}</dt>
              <dd className="font-medium uppercase">{receipt.values.pan || "—"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptCauseLabel}</dt>
              <dd className="font-medium">{receipt.causeTitle}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptFrequencyLabel}</dt>
              <dd className="font-medium">
                {receipt.values.frequency === "monthly" ? ui.monthlyLabel : ui.oneTimeLabel}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptAmountLabel}</dt>
              <dd className="font-heading text-lg font-bold text-primary">
                {formatInr(receipt.values.amount)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{ui.receiptOrgUrnLabel}</dt>
              <dd className="font-medium">{orgUrn}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 print:hidden">
            <Button type="button" onClick={() => window.print()} className="h-11 gap-2">
              <Icon name="printer" className="size-4" />
              {ui.printReceiptLabel}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => {
                setReceipt(null);
                reset();
                setCustomInput("");
              }}
            >
              {ui.donateAgainLabel}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-6" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("company")} />

      <Card>
        <CardContent className="space-y-6 p-6 sm:p-8">
          <Field id="donate-cause" label={ui.causeLabel} error={errorText(errors.cause?.message)}>
            <select
              id="donate-cause"
              {...register("cause")}
              className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"
            >
              <option value="general">{ui.generalFundLabel}</option>
              {causes.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </Field>

          <div className="space-y-2">
            <p className="text-sm font-medium">{ui.frequencyLabel}</p>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ["one-time", ui.oneTimeLabel],
                  ["monthly", ui.monthlyLabel],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setValue("frequency", val)}
                  className={`flex h-11 items-center justify-center rounded-md border text-sm font-medium transition-colors ${
                    frequency === val
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background hover:bg-accent"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium">{ui.amountLabel}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {presetsInr.map((preset) => {
                const active = amount === preset && customInput === "";
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setCustomInput("");
                      setValue("amount", preset, { shouldValidate: true });
                    }}
                    className={`flex h-12 items-center justify-center rounded-md border text-base font-semibold transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-background hover:bg-accent"
                    }`}
                  >
                    {formatInr(preset)}
                  </button>
                );
              })}
            </div>
            <Field id="donate-custom" label={ui.customAmountLabel} error={errorText(errors.amount?.message)}>
              <Input
                id="donate-custom"
                type="number"
                min={100}
                inputMode="numeric"
                placeholder={ui.customAmountPlaceholder}
                value={customInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setCustomInput(val);
                  const num = Number(val);
                  if (Number.isFinite(num) && num > 0) {
                    setValue("amount", Math.round(num), { shouldValidate: true });
                  }
                }}
                className="h-11"
              />
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-5 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-semibold">{ui.donorDetailsTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="donate-name" label={formUi.labels.name} error={errorText(errors.name?.message)}>
              <Input id="donate-name" placeholder={formUi.placeholders.name} {...register("name")} className="h-11" />
            </Field>
            <Field id="donate-phone" label={formUi.labels.phone} error={errorText(errors.phone?.message)}>
              <Input id="donate-phone" type="tel" placeholder={formUi.placeholders.phone} {...register("phone")} className="h-11" />
            </Field>
            <Field id="donate-email" label={formUi.labels.email} error={errorText(errors.email?.message)}>
              <Input id="donate-email" type="email" placeholder={formUi.placeholders.email} {...register("email")} className="h-11" />
            </Field>
            <Field id="donate-city" label={ui.cityLabel} error={errorText(errors.city?.message)}>
              <Input id="donate-city" placeholder={ui.cityPlaceholder} {...register("city")} className="h-11" />
            </Field>
          </div>

          <div className="rounded-lg border bg-surface p-4 space-y-3">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
              <input type="checkbox" {...register("want80g")} className="size-4 accent-primary" />
              <span>{ui.want80gLabel}</span>
            </label>
            {want80g ? (
              <Field id="donate-pan" label={ui.panLabel} hint={ui.panHelper} error={errorText(errors.pan?.message)}>
                <Input
                  id="donate-pan"
                  placeholder={ui.panPlaceholder}
                  maxLength={10}
                  {...register("pan")}
                  className="h-11 uppercase"
                />
              </Field>
            ) : null}
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium">{ui.paymentMethodLabel}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setValue("paymentMethod", method.id)}
                  className={`rounded-lg border p-3.5 text-left transition-colors ${
                    paymentMethod === method.id
                      ? "border-primary bg-accent"
                      : "border-input bg-background hover:bg-accent/50"
                  }`}
                >
                  <p className="text-sm font-semibold">{method.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{method.description}</p>
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted-foreground">{ui.sampleNotice}</p>

          {submitError ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {submitError}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={isSubmitting}>
            {isSubmitting ? ui.submittingLabel : `${ui.submitLabel} · ${formatInr(amount || 0)}`}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
