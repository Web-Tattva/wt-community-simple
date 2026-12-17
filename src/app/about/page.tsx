import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { Heading, Image, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ValuesGrid } from "@/components/sections/values-grid";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/about", ...site.pages.about.seo });
}

export default async function AboutPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { about } = site.pages;

  return (
    <>
      <PageHeader
        title={about.header.title}
        subtitle={about.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: about.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: about.header.title, path: "/about" }])}
      />
      <SectionList
        order={about.sections}
        sections={{
          ...shared,
          story: ({ tone, id }) => (
            <Section tone={tone} aria-labelledby={id}>
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <Heading level={2} id={id} size="lg">
                    {about.story.title}
                  </Heading>
                  {about.story.paragraphs.map((p, i) => (
                    <p key={i} className="text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
                {about.story.image ? (
                  <Reveal className="lg:col-span-5">
                    <div className="overflow-hidden rounded-xl border bg-muted">
                      <Image
                        src={about.story.image.src}
                        alt={about.story.image.alt}
                        width={about.story.image.width}
                        height={about.story.image.height}
                        className="size-full object-cover"
                        sizes="(min-width: 1024px) 40vw, 100vw"
                      />
                    </div>
                  </Reveal>
                ) : null}
              </div>
            </Section>
          ),
          values: ({ tone, id }) => (
            <Section tone={tone} aria-labelledby={id}>
              <div className="mb-10 space-y-2 text-center">
                {about.values.eyebrow ? (
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {about.values.eyebrow}
                  </p>
                ) : null}
                <Heading level={2} id={id} size="lg">
                  {about.values.title}
                </Heading>
              </div>
              <ValuesGrid values={about.values.items} />
            </Section>
          ),
        }}
      />
    </>
  );
}
