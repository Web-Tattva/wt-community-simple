import type { Metadata } from "next";

import { CausesSection } from "@/components/sections/causes-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getCauses, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/causes", ...site.pages.causes.seo });
}

export default async function CausesPage() {
  const [site, causes, shared] = await Promise.all([
    getSite(),
    getCauses(),
    sharedSections({ allCauses: true }),
  ]);
  const { causes: page } = site.pages;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: page.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: page.header.title, path: "/causes" }])}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          causeList: (ctx) => (
            <CausesSection
              {...ctx}
              copy={site.blocks.causes}
              causes={causes}
              ui={site.ui.causes}
              learnMoreLabel={site.ui.learnMore}
            />
          ),
        }}
      />
    </>
  );
}
