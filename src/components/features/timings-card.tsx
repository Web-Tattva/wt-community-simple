import { Card, CardContent, Icon } from "@/components/primitives";
import type { TimingItem } from "@/lib/schema";

export function TimingsCard({ item }: { item: TimingItem }) {
  return (
    <Card className="h-full">
      <CardContent className="flex flex-col gap-2 pt-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-heading text-base font-semibold">{item.title}</h3>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            <Icon name="clock" className="size-3.5" />
            {item.time}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="calendar" className="size-3.5 text-primary" />
            {item.days}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="map-pin" className="size-3.5 text-primary" />
            {item.location}
          </span>
        </div>
        {item.notes ? <p className="text-sm text-muted-foreground">{item.notes}</p> : null}
      </CardContent>
    </Card>
  );
}
