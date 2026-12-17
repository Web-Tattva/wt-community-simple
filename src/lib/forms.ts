/**
 * Form submission. Client-safe: never import data.ts or content JSON here.
 */
import type { FormKind } from "./form-schemas";

export type SubmitFormResult =
  | { ok: true; reference: string }
  | { ok: false; error: "invalid" | "network" };

const PREFIXES: Record<FormKind, string> = {
  contact: "MSG",
  volunteer: "VOL",
  donate: "80G-2026",
  rsvp: "PASS",
};

function makeReference(kind: FormKind): string {
  const code = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${PREFIXES[kind]}-${code}`;
}

export async function submitForm<T extends Record<string, unknown>>(
  kind: FormKind,
  input: T,
  endpoint: string,
): Promise<SubmitFormResult> {
  if (typeof input.company === "string" && input.company.length > 0) {
    return { ok: true, reference: makeReference(kind) };
  }

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, input);
    }
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, reference: makeReference(kind) };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...input }),
    });
    return res.ok
      ? { ok: true, reference: makeReference(kind) }
      : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
