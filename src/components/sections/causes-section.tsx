import { DonationProgress } from "@/components/features/donation-progress";
import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Card, CardContent, Icon, Image, Section, SectionHeading, SmartLink } from "@/components/primitives";
import { causePath } from "@/lib/routes";
import type { Cause, SectionCopy, UiStrings } from "@/lib/schema";

import type { SectionBaseProps, ViewAllLink } from "./types";

type CausesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  causes: Cause[];
  ui: UiStrings["causes"];
  learnMoreLabel: string;
  viewAll?: ViewAllLink;
};

export function CausesSection({ copy, causes, ui, learnMoreLabel, viewAll, tone, id }: CausesSectionProps) {
  if (causes.length === 0) return null;

  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {causes.map((cause) => (
            <Card key={cause.slug} className="flex flex-col overflow-hidden">
              {cause.image ? (
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
                  <Image
                    src={cause.image.src}
                    alt={cause.image.alt}
                    width={cause.image.width}
                    height={cause.image.height}
                    className="size-full object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              ) : null}
              <CardContent className="flex flex-1 flex-col gap-4 pt-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{cause.category}</Badge>
                  <Icon name={cause.icon} className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold">{cause.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{cause.summary}</p>
                </div>

                <div className="mt-auto space-y-4 pt-2">
                  <DonationProgress
                    raisedInr={cause.raisedInr}
                    goalInr={cause.goalInr}
                    supportersCount={cause.supportersCount}
                    labels={ui}
                  />
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm" className="h-10 flex-1">
                      <SmartLink href={`/donate?cause=${cause.slug}`}>{ui.donateButton}</SmartLink>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="h-10">
                      <SmartLink href={causePath(cause.slug)}>{learnMoreLabel}</SmartLink>
                    </Button>
                  </div>
                </div>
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
