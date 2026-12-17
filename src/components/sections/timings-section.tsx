import { TimingsCard } from "@/components/features/timings-card";
import { Reveal } from "@/components/motion/reveal";
import { Button, Section, SectionHeading, SmartLink } from "@/components/primitives";
import type { SectionCopy, TimingItem } from "@/lib/schema";

import type { SectionBaseProps, ViewAllLink } from "./types";

type TimingsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  timings: TimingItem[];
  grouped?: boolean;
  notice?: string;
  viewAll?: ViewAllLink;
};

export function TimingsSection({ copy, timings, grouped = false, notice, viewAll, tone, id }: TimingsSectionProps) {
  if (timings.length === 0) return null;

  const groups = grouped
    ? Array.from(new Set(timings.map((t) => t.group))).map((group) => ({
        group,
        items: timings.filter((t) => t.group === group),
      }))
    : [{ group: "", items: timings }];

  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      {notice ? (
        <p className="mx-auto mb-8 max-w-2xl rounded-lg border border-primary/25 bg-accent/50 px-4 py-3 text-center text-sm text-foreground">
          {notice}
        </p>
      ) : null}
      <Reveal className="space-y-10">
        {groups.map((g) => (
          <div key={g.group || "all"} className="space-y-4">
            {g.group ? <h3 className="font-heading text-xl font-semibold">{g.group}</h3> : null}
            <div className="grid gap-4 md:grid-cols-2">
              {g.items.map((item) => (
                <TimingsCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}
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
