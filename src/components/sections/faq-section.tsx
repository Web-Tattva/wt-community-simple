import { Button, Section, SectionHeading, SmartLink } from "@/components/primitives";
import type { Faq, SectionCopy } from "@/lib/schema";

import { FaqList } from "./faq-list";
import type { SectionBaseProps, ViewAllLink } from "./types";

type FaqSectionProps = SectionBaseProps & {
  copy?: SectionCopy;
  faqs: Faq[];
  limit?: number;
  viewAll?: ViewAllLink;
};

export function FaqSection({ copy, faqs, limit, viewAll, tone, id }: FaqSectionProps) {
  if (faqs.length === 0) return null;
  const shown = limit ? faqs.slice(0, limit) : faqs;
  return (
    <Section tone={tone} aria-labelledby={copy ? id : undefined}>
      {copy ? <SectionHeading id={id} {...copy} /> : null}
      <FaqList faqs={shown} headingLevel={copy ? 3 : 2} />
      {limit && faqs.length > limit && viewAll ? (
        <div className="mt-8 text-center">
          <Button asChild variant="outline" className="h-11">
            <SmartLink href={viewAll.href}>{viewAll.label}</SmartLink>
          </Button>
        </div>
      ) : null}
    </Section>
  );
}
