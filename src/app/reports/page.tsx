import type { Metadata } from "next";

import { ReportsDirectory } from "@/components/features/reports-directory";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getReports, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/reports", ...site.pages.reports.seo });
}

export default async function ReportsPage() {
  const [site, reports] = await Promise.all([getSite(), getReports()]);
  const { reports: page } = site.pages;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: page.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: page.header.title, path: "/reports" }])}
      />
      <Section>
        <ReportsDirectory
          reports={reports}
          allLabel={page.allCategoriesLabel}
          downloadLabel={page.downloadLabel}
          sampleLabel={site.ui.sampleBadge}
          demoNote={page.demoNote}
        />
      </Section>
    </>
  );
}
