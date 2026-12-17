import type { Metadata } from "next";

import { HeroCommunity } from "@/components/sections/hero-community";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getEvents, getNotices, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/", ...site.pages.home.seo });
}

export default async function HomePage() {
  const [site, notices, events, shared] = await Promise.all([
    getSite(),
    getNotices(),
    getEvents(),
    sharedSections(),
  ]);
  const { home } = site.pages;
  const nextEvent = events.find((e) => e.featured) ?? events[0];

  return (
    <SectionList
      order={home.sections}
      sections={{
        ...shared,
        hero: () => (
          <HeroCommunity
            hero={home.hero}
            notices={notices}
            nextEvent={nextEvent}
            externalLabel={site.ui.externalLinkSuffix}
            freeLabel={site.ui.events.freeEntry}
          />
        ),
      }}
    />
  );
}
