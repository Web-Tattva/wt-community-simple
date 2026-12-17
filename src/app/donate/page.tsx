import type { Metadata } from "next";

import { DonateFlow } from "@/components/features/donate-flow";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getCauses, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/donate", ...site.pages.donate.seo });
}

export default async function DonatePage() {
  const [site, causes] = await Promise.all([getSite(), getCauses()]);
  const { donate } = site.pages;

  return (
    <>
      <PageHeader
        title={donate.header.title}
        subtitle={donate.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: donate.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: donate.header.title, path: "/donate" }])}
      />
      <Section>
        <DonateFlow
          causes={causes.map((c) => ({ slug: c.slug, title: c.title }))}
          presetsInr={donate.presetsInr}
          paymentMethods={donate.paymentMethods}
          ui={site.ui.donate}
          formUi={site.ui.form}
          orgName={site.business.legalName}
          orgUrn={site.business.pan80g ?? "80G-SAMPLE-URN"}
          endpoint={site.forms.endpoint}
        />
      </Section>
    </>
  );
}
