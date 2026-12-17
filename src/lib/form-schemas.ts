/**
 * zod schemas for form input (contact, volunteer, donate, event RSVP).
 *
 * Client components import from here via lazy-resolver.ts, never from ./schema.ts:
 * keeping form schemas separate avoids bundling all content schemas into form pages.
 */
import { z } from "zod";

import type { UiStrings } from "./schema";

export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

const nameField = z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong"));
const phoneField = z
  .string()
  .trim()
  .min(1, err("required"))
  .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone"));
const consentField = z.boolean().refine((v) => v, err("consent"));

export const contactFormSchema = z.object({
  name: nameField,
  phone: phoneField,
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  service: z.string().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: consentField,
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

export const volunteerFormSchema = z.object({
  name: nameField,
  phone: phoneField,
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  area: z.string().trim().min(1, err("required")).max(80, err("tooLong")),
  role: z.string().trim().min(1, err("required")).max(120, err("tooLong")),
  availability: z.string().trim().min(1, err("required")).max(80, err("tooLong")),
  message: z.string().trim().max(1500, err("tooLong")),
  consent: consentField,
  company: z.string().max(0).optional(),
});

export type VolunteerFormInput = z.input<typeof volunteerFormSchema>;
export type VolunteerFormValues = z.output<typeof volunteerFormSchema>;

export const donateFormSchema = z.object({
  cause: z.string().trim().min(1, err("required")),
  frequency: z.enum(["one-time", "monthly"]),
  amount: z.number().int().min(100, err("invalidAmount")).max(10000000, err("invalidAmount")),
  name: nameField,
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  phone: phoneField,
  want80g: z.boolean(),
  pan: z
    .string()
    .trim()
    .toUpperCase()
    .refine((v) => v === "" || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v), err("invalidPan")),
  city: z.string().trim().min(1, err("required")).max(80, err("tooLong")),
  paymentMethod: z.enum(["upi", "card", "netbanking"]),
  company: z.string().max(0).optional(),
}).refine((data) => !data.want80g || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(data.pan), {
  path: ["pan"],
  message: "invalidPan",
});

export type DonateFormInput = z.input<typeof donateFormSchema>;
export type DonateFormValues = z.output<typeof donateFormSchema>;

export const rsvpFormSchema = z.object({
  eventSlug: z.string().trim().min(1),
  name: nameField,
  phone: phoneField,
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  seats: z.number().int().min(1, err("required")).max(10, err("tooLong")),
  notes: z.string().trim().max(500, err("tooLong")),
  company: z.string().max(0).optional(),
});

export type RsvpFormInput = z.input<typeof rsvpFormSchema>;
export type RsvpFormValues = z.output<typeof rsvpFormSchema>;

export type FormKind = "contact" | "volunteer" | "donate" | "rsvp";
