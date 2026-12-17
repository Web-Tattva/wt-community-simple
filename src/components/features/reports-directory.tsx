"use client";

import { useMemo, useState } from "react";

import { Badge, Button, Card, CardContent, Icon } from "@/components/primitives";
import { formatShortDate } from "@/lib/format";
import type { ReportItem } from "@/lib/schema";

export function ReportsDirectory({
  reports,
  allLabel,
  downloadLabel,
  sampleLabel,
  demoNote,
}: {
  reports: ReportItem[];
  allLabel: string;
  downloadLabel: string;
  sampleLabel: string;
  demoNote: string;
}) {
  const [category, setCategory] = useState("all");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(reports.map((r) => r.category)))],
    [reports],
  );

  const visible = useMemo(
    () => (category === "all" ? reports : reports.filter((r) => r.category === category)),
    [reports, category],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent"
              }`}
            >
              {cat === "all" ? allLabel : cat}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{demoNote}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((report) => (
          <Card key={report.id}>
            <CardContent className="flex h-full flex-col gap-3 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{report.category}</Badge>
                  <Badge variant="outline">{report.year}</Badge>
                </div>
                {report.sample ? <Badge variant="outline">{sampleLabel}</Badge> : null}
              </div>
              <h2 className="font-heading text-lg font-semibold">{report.title}</h2>
              <p className="text-sm text-muted-foreground">{report.summary}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <span className="text-xs text-muted-foreground">
                  {report.fileType} · {report.fileSize} · {formatShortDate(report.publishedDate)}
                </span>
                <Button
                  type="button"
                  variant={downloadedId === report.id ? "secondary" : "outline"}
                  size="sm"
                  className="h-10 gap-2"
                  onClick={() => setDownloadedId(report.id)}
                >
                  <Icon name={downloadedId === report.id ? "circle-check" : "download"} className="size-4" />
                  {downloadLabel}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
