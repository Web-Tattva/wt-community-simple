import type { Metadata } from "next";

import { VolunteerForm } from "@/components/features/volunteer-form";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/volunteer", ...site.pages.volunteer.seo });
}

export default async function VolunteerPage() {
  const site = await getSite();
  const { volunteer } = site.pages;

  return (
    <>
      <PageHeader
        title={volunteer.header.title}
        subtitle={volunteer.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: volunteer.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: volunteer.header.title, path: "/volunteer" }])}
      />
      <Section>
        <VolunteerForm
          title={volunteer.formTitle}
          subtitle={volunteer.formSubtitle}
          roles={volunteer.roles}
          availabilityOptions={volunteer.availabilityOptions}
          areas={volunteer.areas}
          ui={site.ui.volunteer}
          formUi={site.ui.form}
          endpoint={site.forms.endpoint}
        />
      </Section>
    </>
  );
}
