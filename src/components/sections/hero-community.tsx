import { Badge, Button, Card, CardContent, Container, Heading, Icon, SmartLink } from "@/components/primitives";
import { formatShortDate } from "@/lib/format";
import { eventPath } from "@/lib/routes";
import type { CommunityEvent, Notice, Site } from "@/lib/schema";

type HeroCommunityProps = {
  hero: Site["pages"]["home"]["hero"];
  notices: Notice[];
  nextEvent?: CommunityEvent;
  externalLabel: string;
  freeLabel: string;
};

/**
 * Home hero: "notices and events first" — clean white layout, two CTAs,
 * and a scannable Pinned Notices & Next Event card right beside it.
 * No Reveal wrapper above the fold so LCP renders immediately.
 */
export function HeroCommunity({ hero, notices, nextEvent, externalLabel, freeLabel }: HeroCommunityProps) {
  const pinnedNotices = notices.slice(0, 3);

  return (
    <section className="border-b bg-background py-10 md:py-16">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            {hero.eyebrow ? (
              <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                <Icon name="map-pin" className="size-3.5 text-primary" />
                {hero.eyebrow}
              </p>
            ) : null}

            <Heading level={1} className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {hero.title}
            </Heading>

            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">{hero.subtitle}</p>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6">
                <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                  {hero.primaryCta.label}
                  <Icon name="arrow-right" className="ml-2 size-4" />
                </SmartLink>
              </Button>
              {hero.secondaryCta ? (
                <Button asChild variant="outline" size="lg" className="h-12 px-6">
                  <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                    {hero.secondaryCta.label}
                  </SmartLink>
                </Button>
              ) : null}
            </div>

            {hero.highlights.length > 0 ? (
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-muted-foreground">
                {hero.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Icon name="circle-check" className="size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <Card className="border-primary/20 bg-surface shadow-sm lg:col-span-5">
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b pb-3">
                <h2 className="flex items-center gap-2 font-heading text-base font-semibold">
                  <Icon name="megaphone" className="size-4 text-primary" />
                  {hero.noticesHeading}
                </h2>
                <SmartLink
                  href={hero.allNoticesLink.href}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  {hero.allNoticesLink.label}
                </SmartLink>
              </div>

              {nextEvent ? (
                <SmartLink
                  href={eventPath(nextEvent.slug)}
                  className="block rounded-lg border border-primary/25 bg-background p-3.5 transition-colors hover:border-primary"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="default">{nextEvent.category}</Badge>
                    <span className="text-xs font-medium text-muted-foreground">
                      {formatShortDate(nextEvent.date)} · {nextEvent.time}
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-sm font-semibold text-foreground">{nextEvent.title}</p>
                  <p className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{nextEvent.venue}</span>
                    <span className="font-semibold text-primary">
                      {nextEvent.entryFeeInr === 0 ? freeLabel : `₹${nextEvent.entryFeeInr}`}
                    </span>
                  </p>
                </SmartLink>
              ) : null}

              <ul className="divide-y">
                {pinnedNotices.map((notice) => (
                  <li key={notice.id} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-primary">{notice.category}</span>
                      <span>{formatShortDate(notice.date)}</span>
                    </div>
                    {notice.href ? (
                      <SmartLink
                        href={notice.href}
                        className="mt-0.5 block text-sm font-medium text-foreground hover:text-primary"
                      >
                        {notice.title}
                      </SmartLink>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-foreground">{notice.title}</p>
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
