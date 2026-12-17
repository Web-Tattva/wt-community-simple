import Link from "next/link";

import { JsonLd } from "@/components/features/json-ld";
import { Container, Heading } from "@/components/primitives";

export type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  homeLabel: string;
  breadcrumbLabel: string;
  /** Trail after Home; the last item is the current page (not linked). */
  crumbs: Crumb[];
  breadcrumbJsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

/** Top-of-page title block for inner pages. Renders the page's single <h1>. */
export function PageHeader({ title, subtitle, homeLabel, breadcrumbLabel, crumbs, breadcrumbJsonLd }: PageHeaderProps) {
  const trail: Crumb[] = [{ label: homeLabel, href: "/" }, ...crumbs];
  return (
    <div className="border-b bg-surface">
      {breadcrumbJsonLd ? <JsonLd data={breadcrumbJsonLd} /> : null}
      <Container className="py-section-sm">
        <nav aria-label={breadcrumbLabel} className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            {trail.map((crumb, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
                  {last || !crumb.href ? (
                    <span aria-current={last ? "page" : undefined} className={last ? "text-foreground" : undefined}>
                      {crumb.label}
                    </span>
                  ) : (
                    <>
                      <Link href={crumb.href} className="hover:text-foreground">
                        {crumb.label}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <Heading level={1} size="xl">
          {title}
        </Heading>
        {subtitle ? <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{subtitle}</p> : null}
      </Container>
    </div>
  );
}
