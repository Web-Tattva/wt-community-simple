import { Reveal } from "@/components/motion/reveal";
import { Badge, Card, CardContent, Icon, Section, SectionHeading, SmartLink } from "@/components/primitives";
import { formatShortDate } from "@/lib/format";
import type { Notice, SectionCopy } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type NoticesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  notices: Notice[];
  learnMoreLabel: string;
};

export function NoticesSection({ copy, notices, learnMoreLabel, tone, id }: NoticesSectionProps) {
  if (notices.length === 0) return null;

  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {notices.map((notice) => (
            <Card key={notice.id} className={notice.urgent ? "border-primary/35" : undefined}>
              <CardContent className="flex h-full flex-col gap-2 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={notice.urgent ? "default" : "secondary"}>{notice.category}</Badge>
                    <span className="text-xs text-muted-foreground">{formatShortDate(notice.date)}</span>
                  </div>
                  <Icon name="bell" className="size-4 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{notice.title}</h3>
                <p className="text-sm text-muted-foreground">{notice.summary}</p>
                {notice.href ? (
                  <SmartLink
                    href={notice.href}
                    className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary hover:underline"
                  >
                    {learnMoreLabel}
                    <Icon name="arrow-right" className="size-3.5" />
                  </SmartLink>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
