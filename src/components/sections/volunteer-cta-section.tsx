import { Reveal } from "@/components/motion/reveal";
import { Button, Card, CardContent, Icon, Section, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type VolunteerCtaSectionProps = SectionBaseProps & {
  copy: Site["blocks"]["volunteerCta"];
  externalLabel: string;
};

export function VolunteerCtaSection({ copy, externalLabel, tone, id }: VolunteerCtaSectionProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <Reveal>
        <Card className="border-primary/20 bg-card shadow-sm">
          <CardContent className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {copy.eyebrow ? (
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{copy.eyebrow}</p>
              ) : null}
              <h2 id={id} className="font-heading text-2xl font-bold sm:text-3xl">
                {copy.title}
              </h2>
              <p className="text-muted-foreground">{copy.subtitle}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button asChild size="lg" className="h-11">
                  <SmartLink href={copy.primary.href} externalLabel={externalLabel}>
                    {copy.primary.label}
                    <Icon name="arrow-right" className="ml-2 size-4" />
                  </SmartLink>
                </Button>
                {copy.secondary ? (
                  <Button asChild variant="outline" size="lg" className="h-11">
                    <SmartLink href={copy.secondary.href} externalLabel={externalLabel}>
                      {copy.secondary.label}
                    </SmartLink>
                  </Button>
                ) : null}
              </div>
            </div>

            <ul className="space-y-3 rounded-xl bg-surface p-5 lg:col-span-5">
              {copy.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <Icon name="circle-check" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Reveal>
    </Section>
  );
}
