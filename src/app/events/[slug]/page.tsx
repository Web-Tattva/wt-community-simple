import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EventRsvpForm } from "@/components/features/event-rsvp-form";
import { Badge, Card, CardContent, Icon, Image, Section, SmartLink } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getEventBySlug, getEvents, getSite } from "@/lib/data";
import { formatInr, formatShortDate } from "@/lib/format";
import { eventPath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams((await getEvents()).map((e) => e.slug));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, ev] = await Promise.all([getSite(), getEventBySlug(slug)]);
  if (!ev) return {};
  return pageMetadata(site, {
    path: eventPath(ev.slug),
    title: ev.seo?.title ?? ev.title,
    description: ev.seo?.description ?? ev.summary,
  });
}

export default async function EventDetailPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const [site, ev] = await Promise.all([getSite(), getEventBySlug(slug)]);
  if (!ev) notFound();

  const { ui } = site;
  const eventsTitle = site.pages.events.header.title;

  return (
    <>
      <PageHeader
        title={ev.title}
        subtitle={ev.summary}
        homeLabel={ui.home}
        breadcrumbLabel={ui.breadcrumb}
        crumbs={[{ label: eventsTitle, href: "/events" }, { label: ev.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [
          { name: eventsTitle, path: "/events" },
          { name: ev.title, path: eventPath(ev.slug) },
        ])}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {ev.image ? (
              <div className="overflow-hidden rounded-xl border bg-muted">
                <Image
                  src={ev.image.src}
                  alt={ev.image.alt}
                  width={ev.image.width}
                  height={ev.image.height}
                  className="aspect-[3/2] w-full object-cover"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
              </div>
            ) : null}

            <Card className="bg-surface">
              <CardContent className="grid gap-4 p-5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 text-sm">
                  <Icon name="calendar" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold">{formatShortDate(ev.date)}</p>
                    <p className="text-muted-foreground">
                      {ev.time}
                      {ev.endTime ? ` – ${ev.endTime}` : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <Icon name="map-pin" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold">{ev.venue}</p>
                    <p className="text-muted-foreground">
                      {ev.entryFeeInr === 0 ? ui.events.freeEntry : formatInr(ev.entryFeeInr)} · {ev.spotsLeft}{" "}
                      {ui.events.spotsLeft}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Badge variant="secondary">{ev.category}</Badge>
              {ev.description.map((p, i) => (
                <p key={i} className="text-base text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>

            <SmartLink href="/events" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              {ui.backToEvents}
            </SmartLink>
          </div>

          <div className="lg:col-span-5">
            <EventRsvpForm
              eventSlug={ev.slug}
              entryFeeInr={ev.entryFeeInr}
              ui={ui.rsvp}
              formUi={ui.form}
              freeLabel={ui.events.freeEntry}
              endpoint={site.forms.endpoint}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
