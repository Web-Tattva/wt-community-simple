import { Fragment, type ReactNode } from "react";

import { Section, SectionHeading } from "@/components/primitives";
import {
  getCauses,
  getEvents,
  getFaqs,
  getGallery,
  getLiveStream,
  getNotices,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTimings,
} from "@/lib/data";
import type { SharedSectionKey } from "@/lib/schema";

import { CausesSection } from "./causes-section";
import { CountdownSection } from "./countdown-section";
import { CtaBand } from "./cta-band";
import { EventsSection } from "./events-section";
import { FaqSection } from "./faq-section";
import { GalleryGrid } from "./gallery-grid";
import { LiveSection } from "./live-section";
import { NoticesSection } from "./notices-section";
import { StatsBand } from "./stats-band";
import { TeamGrid } from "./team-grid";
import { Testimonials } from "./testimonials";
import { TimingsSection } from "./timings-section";
import type { SectionTone } from "./types";
import { VolunteerCtaSection } from "./volunteer-cta-section";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

/** Renders sections in the order given by site.json. */
export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

/** Render functions for every shared section, with data loaded from src/lib/data.ts. */
export async function sharedSections(options: { allCauses?: boolean } = {}): Promise<Record<SharedSectionKey, SectionRender>> {
  const [site, notices, causes, events, timings, stats, live, gallery, testimonials, faqs, team] =
    await Promise.all([
      getSite(),
      getNotices(),
      getCauses(),
      getEvents(),
      getTimings(),
      getStats(),
      getLiveStream(),
      getGallery(),
      getTestimonials(),
      getFaqs(),
      getTeam(),
    ]);

  const { ui, blocks } = site;
  const featuredCauses = options.allCauses ? causes : causes.filter((c) => c.featured);
  const shownCauses = featuredCauses.length > 0 ? featuredCauses : causes;
  const nextEvent = events.find((e) => e.featured) ?? events[0];

  return {
    notices: (ctx) => (
      <NoticesSection
        {...ctx}
        copy={blocks.notices}
        notices={notices}
        learnMoreLabel={ui.learnMore}
      />
    ),
    causes: (ctx) => (
      <CausesSection
        {...ctx}
        copy={blocks.causes}
        causes={shownCauses}
        ui={ui.causes}
        learnMoreLabel={ui.learnMore}
        viewAll={shownCauses.length < causes.length ? { label: ui.viewAll, href: "/causes" } : undefined}
      />
    ),
    events: (ctx) => (
      <EventsSection
        {...ctx}
        copy={blocks.events}
        events={events.slice(0, 3)}
        ui={ui.events}
        viewAll={events.length > 3 ? { label: ui.viewAll, href: "/events" } : undefined}
      />
    ),
    countdown: (ctx) => (
      <CountdownSection {...ctx} copy={blocks.countdown} event={nextEvent} ui={ui.events} />
    ),
    timings: (ctx) => (
      <TimingsSection
        {...ctx}
        copy={blocks.timings}
        timings={timings.slice(0, 4)}
        viewAll={{ label: ui.viewAll, href: "/timings" }}
      />
    ),
    stats: ({ tone, id }) => (
      <Section tone={tone} aria-labelledby={id}>
        <SectionHeading id={id} {...blocks.stats} />
        <div className="rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10">
          <StatsBand stats={stats} title={blocks.stats.title} />
        </div>
      </Section>
    ),
    live: (ctx) => (
      <LiveSection
        {...ctx}
        copy={blocks.live}
        live={live}
        playLabel={ui.video.play}
        viewAll={{ label: ui.viewAll, href: "/live" }}
      />
    ),
    gallery: ({ tone, id }) => (
      <Section tone={tone} aria-labelledby={id}>
        <SectionHeading id={id} {...blocks.gallery} />
        <GalleryGrid items={gallery} closeLabel={ui.close} />
      </Section>
    ),
    testimonials: ({ tone, id }) => (
      <Section tone={tone} aria-labelledby={id}>
        <SectionHeading id={id} {...blocks.testimonials} />
        <Testimonials testimonials={testimonials} sampleLabel={ui.sampleBadge} />
      </Section>
    ),
    volunteerCta: (ctx) => (
      <VolunteerCtaSection {...ctx} copy={blocks.volunteerCta} externalLabel={ui.externalLinkSuffix} />
    ),
    faq: (ctx) => (
      <FaqSection
        {...ctx}
        copy={blocks.faq}
        faqs={faqs}
        limit={4}
        viewAll={{ label: ui.viewAll, href: "/faq" }}
      />
    ),
    cta: ({ tone, id }) => (
      <Section tone={tone} aria-labelledby={id}>
        <CtaBand {...blocks.cta} externalLabel={ui.externalLinkSuffix} />
      </Section>
    ),
    team: ({ tone, id }) => (
      <Section tone={tone} aria-labelledby={id}>
        <SectionHeading id={id} {...blocks.team} />
        <TeamGrid team={team} sampleLabel={ui.sampleBadge} />
      </Section>
    ),
  };
}
