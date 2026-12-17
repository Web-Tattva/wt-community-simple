import type { FieldValues, Resolver } from "react-hook-form";

import type { FormKind } from "./form-schemas";

/**
 * react-hook-form resolver that downloads zod, the resolver and the form schemas on the
 * first validation (first blur or submit), not on page load.
 */
export function lazyZodResolver<TInput extends FieldValues, TOutput>(
  kind: FormKind,
): Resolver<TInput, unknown, TOutput> {
  let resolver: Resolver<TInput, unknown, TOutput> | undefined;
  return async (values, context, options) => {
    if (!resolver) {
      const [{ zodResolver }, schemas] = await Promise.all([
        import("@hookform/resolvers/zod"),
        import("./form-schemas"),
      ]);
      const schema = {
        contact: schemas.contactFormSchema,
        volunteer: schemas.volunteerFormSchema,
        donate: schemas.donateFormSchema,
        rsvp: schemas.rsvpFormSchema,
      }[kind];
      resolver = zodResolver(schema as never) as unknown as Resolver<TInput, unknown, TOutput>;
    }
    return resolver(values, context, options);
  };
}
