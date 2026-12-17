/**
 * Active font pairing. To switch, change the import below to another file in ./font-pairings/:
 *
 *   modern  -> Plus Jakarta Sans + Inter            (NGOs, community, events)  [default]
 *   classic -> Source Serif 4 + Source Sans 3       (temples, heritage, trusts)
 *
 * Why an import and not a site.json value: next/font preloads every font a module imports.
 * Importing only the active pairing means only its two fonts are preloaded and downloaded.
 */
import { pairing } from "./font-pairings/modern";

export const FONT_PAIRING = pairing.name;

/** className for <html> that defines --wt-font-body and --wt-font-heading. */
export const fontVariables = `${pairing.body.variable} ${pairing.heading.variable}`;
