import type { Metadata } from "next";

import { YouTubeLite } from "@/components/features/youtube-lite";
import { Badge, Card, CardContent, Heading, Icon, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getLiveStream, getSite } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { path: "/live", ...site.pages.live.seo });
}

export default async function LivePage() {
  const [site, live] = await Promise.all([getSite(), getLiveStream()]);
  const { live: page } = site.pages;
  const { featured, recordings } = live;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        homeLabel={site.ui.home}
        breadcrumbLabel={site.ui.breadcrumb}
        crumbs={[{ label: page.header.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [{ name: page.header.title, path: "/live" }])}
      />
      <Section>
        <div className="mx-auto max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="default" className="gap-1.5">
              <Icon name="radio" className="size-3.5" />
              {page.liveBadgeLabel}
            </Badge>
            <span className="text-sm font-medium text-muted-foreground">
              {page.scheduleLabel}: {featured.scheduleText}
            </span>
          </div>

          <YouTubeLite
            videoId={featured.videoId}
            title={featured.title}
            playLabel={site.ui.video.play}
            posterSrc={featured.poster?.src}
          />

          <div className="space-y-1">
            <Heading level={2} size="md">
              {featured.title}
            </Heading>
            <p className="text-muted-foreground">{featured.description}</p>
          </div>
        </div>
      </Section>

      {recordings.length > 0 ? (
        <Section tone="surface" aria-labelledby="recordings-heading">
          <Heading level={2} id="recordings-heading" size="lg" className="mb-8 text-center">
            {page.recordingsTitle}
          </Heading>
          <div className="grid gap-6 md:grid-cols-3">
            {recordings.map((rec) => (
              <Card key={rec.id} className="overflow-hidden">
                <CardContent className="space-y-3 p-5">
                  <YouTubeLite
                    videoId={rec.videoId}
                    title={rec.title}
                    playLabel={site.ui.video.play}
                    posterSrc={featured.poster?.src}
                  />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <Badge variant="secondary">{rec.category}</Badge>
                    <span>
                      {formatShortDate(rec.date)} · {rec.duration}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-semibold">{rec.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
