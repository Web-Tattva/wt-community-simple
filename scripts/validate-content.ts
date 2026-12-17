/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { causePath, eventPath, STATIC_ROUTES } from "../src/lib/routes";
import {
  causesSchema,
  eventsSchema,
  faqsSchema,
  gallerySchema,
  legalSchema,
  liveStreamSchema,
  noticesSchema,
  reportsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  timingsSchema,
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const notices = load("data/notices.json", noticesSchema);
const causes = load("data/causes.json", causesSchema);
const events = load("data/events.json", eventsSchema);
const timings = load("data/timings.json", timingsSchema);
const reports = load("data/reports.json", reportsSchema);
const liveData = load("data/live.json", liveStreamSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const gallery = load("data/gallery.json", gallerySchema);
const stats = load("data/stats.json", statsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (
  site &&
  legal &&
  notices &&
  causes &&
  events &&
  timings &&
  reports &&
  liveData &&
  team &&
  testimonials &&
  faqs &&
  gallery &&
  stats
) {
  const liveMode = !site.demoBadge.enabled;

  for (const slug of duplicates(causes.map((c) => c.slug))) {
    errors.push(`data/causes.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(events.map((e) => e.slug))) {
    errors.push(`data/events.json: duplicate slug "${slug}"`);
  }
  for (const id of duplicates(notices.map((n) => n.id))) {
    errors.push(`data/notices.json: duplicate id "${id}"`);
  }
  for (const id of duplicates(timings.map((t) => t.id))) {
    errors.push(`data/timings.json: duplicate id "${id}"`);
  }
  for (const id of duplicates(reports.map((r) => r.id))) {
    errors.push(`data/reports.json: duplicate id "${id}"`);
  }
  for (const slug of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${slug}"`);
  }
  for (const src of duplicates(gallery.map((g) => g.src))) {
    warnings.push(`data/gallery.json: image used twice "${src}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...causes.map((c) => causePath(c.slug)),
    ...events.map((e) => eventPath(e.slug)),
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const links: Array<readonly [string, string]> = [
    ...site.nav.main.map((l) => ["nav.main", l.href] as const),
    ["nav.cta", site.nav.cta.href] as const,
    ...site.footer.columns.flatMap((c) => c.links.map((l) => [`footer.columns "${c.title}"`, l.href] as const)),
    ["pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href] as const,
    ["pages.home.hero.allNoticesLink", site.pages.home.hero.allNoticesLink.href] as const,
    ...(site.pages.home.hero.secondaryCta
      ? [["pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href] as const]
      : []),
    ["blocks.cta.primary", site.blocks.cta.primary.href] as const,
    ...(site.blocks.cta.secondary ? [["blocks.cta.secondary", site.blocks.cta.secondary.href] as const] : []),
    ["blocks.volunteerCta.primary", site.blocks.volunteerCta.primary.href] as const,
    ...(site.blocks.volunteerCta.secondary
      ? [["blocks.volunteerCta.secondary", site.blocks.volunteerCta.secondary.href] as const]
      : []),
    ...notices.filter((n) => n.href).map((n) => [`data/notices.json (${n.id})`, n.href!] as const),
  ];
  for (const [where, href] of links) {
    if (href.startsWith("/") && !knownRoutes.has(normalize(href))) {
      errors.push(
        `${where}: "${href}" is not a page. Known pages: ${[...knownRoutes].join(", ")}`,
      );
    }
  }

  // Local image files exist under /public
  checkImage("content/site.json business.logo", site.business.logo);
  checkImage("content/site.json pages.home.hero.image", site.pages.home.hero.image);
  checkImage("content/site.json pages.about.story.image", site.pages.about.story.image);
  checkImage("data/live.json featured.poster", liveData.featured.poster);
  for (const c of causes) checkImage(`data/causes.json (${c.slug})`, c.image);
  for (const e of events) checkImage(`data/events.json (${e.slug})`, e.image);
  for (const t of team) checkImage(`data/team.json (${t.name})`, t.image);
  for (const g of gallery) checkImage("data/gallery.json", g);

  // Legal templates render cleanly
  const sampleVars = {
    url: site.url,
    year: "2026",
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: site.contact.address.city,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
  for (const page of legal.pages) {
    const allText = [
      page.title,
      page.description,
      ...page.intro,
      ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.list]),
    ].join("\n");
    const filled = fillTemplate(allText, sampleVars);
    const leftover = filled.match(/\{\{[^}]+\}\}/g);
    if (leftover) {
      errors.push(`content/legal.json (${page.key}): unknown placeholders: ${leftover.join(", ")}`);
    }
  }

  // Live-mode checks
  if (liveMode) {
    if (/example\.(com|org)/i.test(site.url)) errors.push("content/site.json: url is still example.*");
    if (/example\.(com|org)/i.test(site.contact.email)) errors.push("content/site.json: email is still example.*");
    if (site.seo.noindex) warnings.push("content/site.json: seo.noindex is true while demoBadge.enabled is false");
    if (testimonials.some((t) => t.sample)) errors.push("data/testimonials.json: sample: true items remain");
    if (team.some((t) => t.sample)) errors.push("data/team.json: sample: true items remain");
    if (stats.some((s) => s.sample)) errors.push("data/stats.json: sample: true items remain");
    if (reports.some((r) => r.sample)) errors.push("data/reports.json: sample: true items remain");
  }
}

for (const w of warnings) console.warn(`warn: ${w}`);
if (errors.length > 0) {
  console.error(`\nContent validation failed (${errors.length} error${errors.length === 1 ? "" : "s"}):\n`);
  for (const e of errors) console.error(`- ${e}\n`);
  process.exit(1);
}
console.log("Content validation passed.");
