import type { Metadata } from "next";

import { ContactForm } from "@/components/features/contact-form";
import { MapEmbed } from "@/components/features/map-embed";
import { Section, SectionHeading } from "@/components/primitives";
import { ContactDetails } from "@/components/sections/contact-details";
import { PageHeader } from "@/components/sections/page-header";
import { getCauses, getLegalPageByKey, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { directionsHref, mapEmbedSrc } from "@/lib/site-utils";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/contact", ...site.pages.contact.seo });
}

export default async function ContactPage() {
  const [site, causes, privacy] = await Promise.all([
    getSite(),
    getCauses(),
    getLegalPageByKey("privacy"),
  ]);
  const { contact } = site.pages;

  return (
    <>
      <PageHeader
        title={contact.header.title}
        subtitle={contact.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: contact.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: contact.header.title, path: "/contact" }])}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading {...contact.form} align="left" />
            <ContactForm
              copy={site.ui.form}
              privacy={{ label: site.ui.cookie.policyLink, href: privacy ? `/legal/${privacy.slug}` : null }}
              services={causes.map((c) => ({ value: c.slug, label: c.title }))}
              endpoint={site.forms.endpoint}
            />
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <SectionHeading {...contact.info} align="left" />
              <ContactDetails site={site} />
            </div>

            <div className="space-y-4">
              <SectionHeading {...contact.map} align="left" />
              <MapEmbed
                src={mapEmbedSrc(site)}
                title={site.ui.map.iframeTitle}
                loadLabel={site.ui.map.load}
                note={site.ui.map.note}
                directionsHref={directionsHref(site)}
                directionsLabel={site.ui.getDirections}
                externalLabel={site.ui.externalLinkSuffix}
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
