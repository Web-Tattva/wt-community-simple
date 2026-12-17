import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DonationProgress } from "@/components/features/donation-progress";
import { Badge, Button, Card, CardContent, Icon, Image, Section, SmartLink } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getCauseBySlug, getCauses, getSite } from "@/lib/data";
import { formatInr } from "@/lib/format";
import { causePath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams((await getCauses()).map((c) => c.slug));
}

export async function generateMetadata({ params }: PageProps<"/causes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, cause] = await Promise.all([getSite(), getCauseBySlug(slug)]);
  if (!cause) return {};
  return pageMetadata(site, {
    path: causePath(cause.slug),
    title: cause.seo?.title ?? cause.title,
    description: cause.seo?.description ?? cause.summary,
  });
}

export default async function CauseDetailPage({ params }: PageProps<"/causes/[slug]">) {
  const { slug } = await params;
  const [site, cause] = await Promise.all([getSite(), getCauseBySlug(slug)]);
  if (!cause) notFound();

  const { ui } = site;
  const causesTitle = site.pages.causes.header.title;

  return (
    <>
      <PageHeader
        title={cause.title}
        subtitle={cause.summary}
        homeLabel={ui.home}
        breadcrumbLabel={ui.breadcrumb}
        crumbs={[{ label: causesTitle, href: "/causes" }, { label: cause.title }]}
        breadcrumbJsonLd={breadcrumbJsonLd(site, [
          { name: causesTitle, path: "/causes" },
          { name: cause.title, path: causePath(cause.slug) },
        ])}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {cause.image ? (
              <div className="overflow-hidden rounded-xl border bg-muted">
                <Image
                  src={cause.image.src}
                  alt={cause.image.alt}
                  width={cause.image.width}
                  height={cause.image.height}
                  className="aspect-[3/2] w-full object-cover"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
              </div>
            ) : null}

            <div className="space-y-4">
              <Badge variant="secondary">{cause.category}</Badge>
              {cause.description.map((p, i) => (
                <p key={i} className="text-base text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>

            {cause.features.length > 0 ? (
              <div className="space-y-3 pt-2">
                <h2 className="font-heading text-xl font-semibold">{ui.causes.featuresTitle}</h2>
                <ul className="grid gap-2.5">
                  {cause.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Icon name="circle-check" className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="pt-2">
              <SmartLink href="/causes" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                {ui.backToCauses}
              </SmartLink>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Card className="border-primary/25 bg-surface">
              <CardContent className="space-y-5 p-6">
                <DonationProgress
                  raisedInr={cause.raisedInr}
                  goalInr={cause.goalInr}
                  supportersCount={cause.supportersCount}
                  labels={ui.causes}
                />
                <Button asChild size="lg" className="h-12 w-full">
                  <SmartLink href={`/donate?cause=${cause.slug}`}>
                    {ui.causes.donateButton}
                    <Icon name="arrow-right" className="ml-2 size-4" />
                  </SmartLink>
                </Button>
              </CardContent>
            </Card>

            {cause.impactTiers.length > 0 ? (
              <Card>
                <CardContent className="space-y-4 p-6">
                  <h2 className="font-heading text-lg font-semibold">{ui.causes.impactTiersTitle}</h2>
                  <ul className="divide-y">
                    {cause.impactTiers.map((tier) => (
                      <li key={tier.amountInr} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                        <span className="text-sm text-muted-foreground">{tier.label}</span>
                        <span className="shrink-0 font-heading font-bold text-primary">
                          {formatInr(tier.amountInr)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}
