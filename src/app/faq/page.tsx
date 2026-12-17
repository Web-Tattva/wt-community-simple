import type { Metadata } from "next";

import { Section } from "@/components/primitives";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { getFaqs, getSite } from "@/lib/data";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/faq", ...site.pages.faq.seo });
}

export default async function FaqPage() {
  const [site, faqs] = await Promise.all([getSite(), getFaqs()]);
  const { faq } = site.pages;

  return (
    <>
      <PageHeader
        title={faq.header.title}
        subtitle={faq.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: faq.header.title }]}
        breadcrumbJsonLd={[
          breadcrumbJsonLd(site, [{ name: faq.header.title, path: "/faq" }]),
          faqJsonLd(faqs),
        ]}
      />
      <Section>
        <FaqList faqs={faqs} headingLevel={2} />
      </Section>
    </>
  );
}
