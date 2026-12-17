/**
 * zod schemas for every content file (content/*.json, data/*.json).
 *
 * - Objects are strict: an unknown or misspelled key is an error.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);
export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

/* -------------------------------------------------------------------------- */
/* Section keys (used by SectionList in src/components/sections/registry.tsx) */
/* -------------------------------------------------------------------------- */

export const SHARED_SECTION_KEYS = [
  "notices",
  "causes",
  "events",
  "countdown",
  "timings",
  "stats",
  "live",
  "gallery",
  "testimonials",
  "volunteerCta",
  "faq",
  "cta",
  "team",
] as const;

export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const PAGE_SECTION_KEYS = {
  home: ["hero", ...SHARED_SECTION_KEYS] as const,
  about: ["story", "values", ...SHARED_SECTION_KEYS] as const,
  causes: ["causeList", ...SHARED_SECTION_KEYS] as const,
  events: ["eventDirectory", ...SHARED_SECTION_KEYS] as const,
  timings: ["timingList", ...SHARED_SECTION_KEYS] as const,
} as const;

function sectionOrder<K extends string>(keys: readonly [K, ...K[]]) {
  return z.array(z.enum(keys)).min(1);
}

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  backToCauses: text,
  backToEvents: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    note: text,
    iframeTitle: text,
  }),
  video: z.strictObject({
    play: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  causes: z.strictObject({
    raised: text,
    goal: text,
    supporters: text,
    fundedSuffix: text,
    donateButton: text,
    impactTiersTitle: text,
    featuresTitle: text,
  }),
  events: z.strictObject({
    listView: text,
    calendarView: text,
    allCategories: text,
    freeEntry: text,
    spotsLeft: text,
    rsvpButton: text,
    countdownDays: text,
    countdownHours: text,
    countdownMinutes: text,
    countdownLiveNow: text,
    noEventsInMonth: text,
    prevMonth: text,
    nextMonth: text,
  }),
  donate: z.strictObject({
    causeLabel: text,
    generalFundLabel: text,
    frequencyLabel: text,
    oneTimeLabel: text,
    monthlyLabel: text,
    amountLabel: text,
    customAmountLabel: text,
    customAmountPlaceholder: text,
    donorDetailsTitle: text,
    want80gLabel: text,
    panLabel: text,
    panPlaceholder: text,
    panHelper: text,
    cityLabel: text,
    cityPlaceholder: text,
    paymentMethodLabel: text,
    submitLabel: text,
    submittingLabel: text,
    receiptTitle: text,
    receiptSubtitle: text,
    receiptNumberLabel: text,
    receiptDateLabel: text,
    receiptDonorLabel: text,
    receiptPanLabel: text,
    receiptCauseLabel: text,
    receiptAmountLabel: text,
    receiptFrequencyLabel: text,
    receiptOrgUrnLabel: text,
    printReceiptLabel: text,
    donateAgainLabel: text,
    sampleNotice: text,
  }),
  rsvp: z.strictObject({
    title: text,
    subtitle: text,
    seatsLabel: text,
    totalLabel: text,
    notesLabel: text,
    notesPlaceholder: text,
    submitLabel: text,
    submittingLabel: text,
    successTitle: text,
    successMessage: text,
    passLabel: text,
  }),
  volunteer: z.strictObject({
    areaLabel: text,
    roleLabel: text,
    availabilityLabel: text,
    submitLabel: text,
    submittingLabel: text,
    successTitle: text,
    successMessage: text,
    refLabel: text,
  }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      invalidPan: text,
      invalidAmount: text,
      tooShort: text,
      tooLong: text,
      consent: text,
    }),
  }),
  footer: z.strictObject({
    contact: text,
    legal: text,
    followUs: text,
    gstin: text,
    registration: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  notFound: z.strictObject({
    code: text,
    title: text,
    message: text,
    cta: text,
  }),
});

const blocksSchema = z.strictObject({
  notices: sectionCopySchema,
  causes: sectionCopySchema,
  events: sectionCopySchema,
  countdown: sectionCopySchema,
  timings: sectionCopySchema,
  stats: sectionCopySchema,
  live: sectionCopySchema,
  gallery: sectionCopySchema,
  testimonials: sectionCopySchema,
  volunteerCta: z.strictObject({
    eyebrow: text.optional(),
    title: text,
    subtitle: text,
    primary: linkSchema,
    secondary: linkSchema.optional(),
    highlights: z.array(text).max(4),
  }),
  faq: sectionCopySchema,
  cta: z.strictObject({
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
  team: sectionCopySchema,
});

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      highlights: z.array(text).max(4),
      noticesHeading: text,
      allNoticesLink: linkSchema,
      image: imageSchema.optional(),
    }),
    sections: sectionOrder(PAGE_SECTION_KEYS.home),
  }),
  about: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    story: z.strictObject({
      title: text,
      paragraphs: z.array(text).min(1),
      image: imageSchema.optional(),
    }),
    values: sectionCopySchema.extend({
      items: z
        .array(z.strictObject({ icon: iconName, title: text, description: text }))
        .max(6),
    }),
    sections: sectionOrder(PAGE_SECTION_KEYS.about),
  }),
  causes: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionOrder(PAGE_SECTION_KEYS.causes),
  }),
  donate: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    presetsInr: z.array(z.number().int().positive()).min(3).max(6),
    paymentMethods: z.array(
      z.strictObject({
        id: z.enum(["upi", "card", "netbanking"]),
        label: text,
        description: text,
      }),
    ).min(1),
  }),
  events: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionOrder(PAGE_SECTION_KEYS.events),
  }),
  timings: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    notice: text.optional(),
    sections: sectionOrder(PAGE_SECTION_KEYS.timings),
  }),
  gallery: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    allCategoriesLabel: text,
  }),
  live: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    recordingsTitle: text,
    liveBadgeLabel: text,
    scheduleLabel: text,
  }),
  volunteer: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    formTitle: text,
    formSubtitle: text,
    roles: z.array(text).min(1),
    availabilityOptions: z.array(text).min(1),
    areas: z.array(text).min(1),
  }),
  reports: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    downloadLabel: text,
    allCategoriesLabel: text,
    demoNote: text,
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
  }),
});

export const siteSchema = z.strictObject({
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    priceRange: text.optional(),
    registrationNo: text.optional(),
    pan80g: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
  }),
  theme: z.strictObject({
    colorPreset: z.enum(COLOR_PRESET_NAMES),
    defaultMode: z.enum(["light", "dark", "system"]),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

const sample = z.boolean();

export const noticeSchema = z.strictObject({
  id: text,
  title: text,
  date: z.iso.date(),
  category: text,
  summary: text.max(220),
  urgent: z.boolean(),
  href: href.optional(),
});

export const causeSchema = z.strictObject({
  slug,
  title: text,
  category: text,
  summary: text.max(200),
  description: z.array(text).min(1),
  icon: iconName,
  image: imageSchema.optional(),
  goalInr: z.number().int().positive(),
  raisedInr: z.number().int().nonnegative(),
  supportersCount: z.number().int().nonnegative(),
  impactTiers: z.array(
    z.strictObject({
      amountInr: z.number().int().positive(),
      label: text,
    }),
  ),
  features: z.array(text),
  featured: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const eventSchema = z.strictObject({
  slug,
  title: text,
  category: text,
  date: z.iso.date(),
  time: text,
  endTime: text.optional(),
  venue: text,
  summary: text.max(220),
  description: z.array(text).min(1),
  image: imageSchema.optional(),
  entryFeeInr: z.number().int().nonnegative(),
  capacity: z.number().int().positive(),
  spotsLeft: z.number().int().nonnegative(),
  featured: z.boolean(),
  rsvpEnabled: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const timingItemSchema = z.strictObject({
  id: text,
  group: text,
  title: text,
  time: text,
  days: text,
  location: text,
  notes: text.optional(),
});

export const reportSchema = z.strictObject({
  id: text,
  title: text,
  year: text,
  category: text,
  summary: text.max(240),
  fileSize: text,
  fileType: text,
  publishedDate: z.iso.date(),
  sample,
});

export const liveStreamSchema = z.strictObject({
  featured: z.strictObject({
    videoId: z.string().regex(/^[\w-]{11}$/, "11-character YouTube video id"),
    title: text,
    status: z.enum(["live", "scheduled", "replay"]),
    scheduleText: text,
    description: text,
    poster: imageSchema.optional(),
  }),
  recordings: z.array(
    z.strictObject({
      id: text,
      videoId: z.string().regex(/^[\w-]{11}$/, "11-character YouTube video id"),
      title: text,
      date: z.iso.date(),
      duration: text,
      category: text,
    }),
  ),
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  location: text.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
});

export const galleryItemSchema = imageSchema.extend({
  category: text,
  caption: text.optional(),
});

export const statSchema = z.strictObject({
  value: text,
  label: text,
  note: text.optional(),
  sample,
});

export const noticesSchema = z.array(noticeSchema);
export const causesSchema = z.array(causeSchema);
export const eventsSchema = z.array(eventSchema);
export const timingsSchema = z.array(timingItemSchema);
export const reportsSchema = z.array(reportSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const gallerySchema = z.array(galleryItemSchema);
export const statsSchema = z.array(statSchema);

export type Notice = z.infer<typeof noticeSchema>;
export type Cause = z.infer<typeof causeSchema>;
export type CommunityEvent = z.infer<typeof eventSchema>;
export type TimingItem = z.infer<typeof timingItemSchema>;
export type ReportItem = z.infer<typeof reportSchema>;
export type LiveStreamData = z.infer<typeof liveStreamSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type Stat = z.infer<typeof statSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];
