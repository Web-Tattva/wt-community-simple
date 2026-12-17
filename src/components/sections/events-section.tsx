import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Card, CardContent, Icon, Section, SectionHeading, SmartLink } from "@/components/primitives";
import { formatInr, formatShortDate } from "@/lib/format";
import { eventPath } from "@/lib/routes";
import type { CommunityEvent, SectionCopy, UiStrings } from "@/lib/schema";

import type { SectionBaseProps, ViewAllLink } from "./types";

type EventsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  events: CommunityEvent[];
  ui: UiStrings["events"];
  viewAll?: ViewAllLink;
};

export function EventsSection({ copy, events, ui, viewAll, tone, id }: EventsSectionProps) {
  if (events.length === 0) return null;

  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {events.map((ev) => (
            <Card key={ev.slug} className="flex flex-col">
              <CardContent className="flex flex-1 flex-col gap-3 pt-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{ev.category}</Badge>
                  <span className="text-xs font-semibold text-primary">
                    {ev.entryFeeInr === 0 ? ui.freeEntry : formatInr(ev.entryFeeInr)}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold">{ev.title}</h3>
                <p className="text-sm text-muted-foreground">{ev.summary}</p>
                <div className="mt-auto space-y-1 border-t pt-3 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <Icon name="calendar" className="size-3.5 text-primary" />
                    <span>
                      {formatShortDate(ev.date)} · {ev.time}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Icon name="map-pin" className="size-3.5 text-primary" />
                    <span>{ev.venue}</span>
                  </p>
                </div>
                <Button asChild size="sm" variant="outline" className="mt-2 h-10 w-full">
                  <SmartLink href={eventPath(ev.slug)}>{ui.rsvpButton}</SmartLink>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Reveal>
      {viewAll ? (
        <div className="mt-8 text-center">
          <Button asChild variant="outline" className="h-11">
            <SmartLink href={viewAll.href}>{viewAll.label}</SmartLink>
          </Button>
        </div>
      ) : null}
    </Section>
  );
}
