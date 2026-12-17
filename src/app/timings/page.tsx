import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { TimingsSection } from "@/components/sections/timings-section";
import { getSite, getTimings } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/timings", ...site.pages.timings.seo });
}

export default async function TimingsPage() {
  const [site, timings, shared] = await Promise.all([getSite(), getTimings(), sharedSections()]);
  const { timings: page } = site.pages;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: page.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: page.header.title, path: "/timings" }])}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          timingList: (ctx) => (
            <TimingsSection
              {...ctx}
              copy={site.blocks.timings}
              timings={timings}
              grouped
              notice={page.notice}
            />
          ),
        }}
      />
    </>
  );
}
