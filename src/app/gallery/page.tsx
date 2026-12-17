import type { Metadata } from "next";

import { GalleryFilter } from "@/components/features/gallery-filter";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getGallery, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/gallery", ...site.pages.gallery.seo });
}

export default async function GalleryPage() {
  const [site, gallery] = await Promise.all([getSite(), getGallery()]);
  const { gallery: page } = site.pages;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: page.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: page.header.title, path: "/gallery" }])}
      />
      <Section>
        <GalleryFilter items={gallery} allLabel={page.allCategoriesLabel} />
      </Section>
    </>
  );
}
