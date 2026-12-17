import type { Metadata } from "next";

import { EventsDirectory } from "@/components/features/events-directory";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getEvents, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/events", ...site.pages.events.seo });
}

export default async function EventsPage() {
  const [site, events, shared] = await Promise.all([getSite(), getEvents(), sharedSections()]);
  const { events: page } = site.pages;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: page.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: page.header.title, path: "/events" }])}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          eventDirectory: ({ tone, id }) => (
            <Section tone={tone} aria-labelledby={id}>
              <h2 id={id} className="sr-only">
                {page.header.title}
              </h2>
              <EventsDirectory events={events} ui={site.ui.events} />
            </Section>
          ),
        }}
      />
    </>
  );
}
