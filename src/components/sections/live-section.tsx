import { YouTubeLite } from "@/components/features/youtube-lite";
import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Icon, Section, SectionHeading, SmartLink } from "@/components/primitives";
import type { LiveStreamData, SectionCopy } from "@/lib/schema";

import type { SectionBaseProps, ViewAllLink } from "./types";

type LiveSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  live: LiveStreamData;
  playLabel: string;
  viewAll?: ViewAllLink;
};

export function LiveSection({ copy, live, playLabel, viewAll, tone, id }: LiveSectionProps) {
  const { featured } = live;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Reveal>
        <div className="mx-auto max-w-4xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="secondary" className="gap-1.5">
              <Icon name="radio" className="size-3.5 text-primary" />
              {featured.scheduleText}
            </Badge>
            {viewAll ? (
              <Button asChild variant="ghost" size="sm" className="h-9">
                <SmartLink href={viewAll.href}>
                  {viewAll.label}
                  <Icon name="arrow-right" className="ml-1.5 size-3.5" />
                </SmartLink>
              </Button>
            ) : null}
          </div>
          <YouTubeLite
            videoId={featured.videoId}
            title={featured.title}
            playLabel={playLabel}
            posterSrc={featured.poster?.src}
          />
          <p className="text-center text-sm text-muted-foreground">{featured.description}</p>
        </div>
      </Reveal>
    </Section>
  );
}
