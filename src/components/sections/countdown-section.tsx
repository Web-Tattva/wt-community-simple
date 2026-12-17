import { EventCountdown } from "@/components/features/event-countdown";
import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Card, CardContent, Icon, Section, SectionHeading, SmartLink } from "@/components/primitives";
import { formatShortDate } from "@/lib/format";
import { eventPath } from "@/lib/routes";
import type { CommunityEvent, SectionCopy, UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type CountdownSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  event?: CommunityEvent;
  ui: UiStrings["events"];
};

export function CountdownSection({ copy, event, ui, tone, id }: CountdownSectionProps) {
  if (!event) return null;

  return (
    <Section tone={tone} size="sm" aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Reveal>
        <Card className="border-primary/25 bg-card shadow-sm">
          <CardContent className="grid items-center gap-6 p-6 md:grid-cols-12 md:p-8">
            <div className="space-y-2 md:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{event.category}</Badge>
                <span className="text-sm font-medium text-muted-foreground">
                  {formatShortDate(event.date)} · {event.time}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold">{event.title}</h3>
              <p className="text-sm text-muted-foreground">{event.summary}</p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="map-pin" className="size-4 text-primary" />
                <span>{event.venue}</span>
              </p>
            </div>

            <div className="space-y-4 md:col-span-5">
              <EventCountdown
                targetDateIso={event.date}
                labels={{
                  days: ui.countdownDays,
                  hours: ui.countdownHours,
                  minutes: ui.countdownMinutes,
                  liveNow: ui.countdownLiveNow,
                }}
              />
              <Button asChild className="h-11 w-full">
                <SmartLink href={eventPath(event.slug)}>
                  {ui.rsvpButton}
                  <Icon name="ticket" className="ml-2 size-4" />
                </SmartLink>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </Section>
  );
}
