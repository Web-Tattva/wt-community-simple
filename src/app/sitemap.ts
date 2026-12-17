import type { MetadataRoute } from "next";

import { getCauses, getEvents, getLegalPages, getSite } from "@/lib/data";
import { causePath, eventPath, STATIC_ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site-utils";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, causes, events, legalPages] = await Promise.all([
    getSite(),
    getCauses(),
    getEvents(),
    getLegalPages(),
  ]);
  if (site.seo.noindex) return [];

  const lastModified = new Date();
  return [
    ...STATIC_ROUTES.map((path) => ({
      url: absoluteUrl(site, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...causes.map((cause) => ({
      url: absoluteUrl(site, causePath(cause.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...events.map((ev) => ({
      url: absoluteUrl(site, eventPath(ev.slug)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(site, `/legal/${page.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
