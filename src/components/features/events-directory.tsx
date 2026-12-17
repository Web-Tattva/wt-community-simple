"use client";

import { useMemo, useState } from "react";

import { Badge, Button, Card, CardContent, Icon, Image, SmartLink } from "@/components/primitives";
import { formatInr, formatShortDate } from "@/lib/format";
import { eventPath } from "@/lib/routes";
import type { CommunityEvent, UiStrings } from "@/lib/schema";

type EventsDirectoryProps = {
  events: CommunityEvent[];
  ui: UiStrings["events"];
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function EventsDirectory({ events, ui }: EventsDirectoryProps) {
  const [view, setView] = useState<"list" | "calendar">("list");
  const [category, setCategory] = useState<string>("all");

  const initialMonth = useMemo(() => {
    const first = events[0]?.date;
    if (first) {
      const [y, m] = first.split("-").map(Number);
      if (y && m) return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, [events]);

  const [monthDate, setMonthDate] = useState<Date>(initialMonth);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(events.map((e) => e.category)))],
    [events],
  );

  const filtered = useMemo(
    () => (category === "all" ? events : events.filter((e) => e.category === category)),
    [events, category],
  );

  const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(monthDate);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventsByDay = useMemo(() => {
    const y = monthDate.getFullYear();
    const m = monthDate.getMonth();
    const map = new Map<number, CommunityEvent[]>();
    for (const ev of filtered) {
      const [ey, em, ed] = ev.date.split("-").map(Number);
      if (ey === y && em === m + 1 && ed) {
        const list = map.get(ed) ?? [];
        list.push(ev);
        map.set(ed, list);
      }
    }
    return map;
  }, [filtered, monthDate]);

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
              {cat === "all" ? ui.allCategories : cat}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg border bg-background p-1">
          <button
            type="button"
            onClick={() => setView("list")}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors ${
              view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon name="list" className="size-4" />
            {ui.listView}
          </button>
          <button
            type="button"
            onClick={() => setView("calendar")}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors ${
              view === "calendar" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon name="calendar" className="size-4" />
            {ui.calendarView}
          </button>
        </div>
      </div>

      {view === "list" ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((ev) => (
            <Card key={ev.slug} className="flex flex-col overflow-hidden">
              {ev.image ? (
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
                  <Image
                    src={ev.image.src}
                    alt={ev.image.alt}
                    width={ev.image.width}
                    height={ev.image.height}
                    className="size-full object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              ) : null}
              <CardContent className="flex flex-1 flex-col gap-3 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary">{ev.category}</Badge>
                  <span className="text-sm font-semibold text-primary">
                    {ev.entryFeeInr === 0 ? ui.freeEntry : formatInr(ev.entryFeeInr)}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-semibold">{ev.title}</h3>
                <p className="text-sm text-muted-foreground">{ev.summary}</p>
                <div className="mt-auto space-y-1.5 border-t pt-3 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Icon name="calendar" className="size-4 text-primary" />
                    <span>
                      {formatShortDate(ev.date)} · {ev.time}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Icon name="map-pin" className="size-4 text-primary" />
                    <span>{ev.venue}</span>
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">
                    {ev.spotsLeft} {ui.spotsLeft}
                  </span>
                  <Button asChild size="sm" className="h-10">
                    <SmartLink href={eventPath(ev.slug)}>{ui.rsvpButton}</SmartLink>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="space-y-4 p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-10"
                onClick={() => setMonthDate(new Date(year, month - 1, 1))}
              >
                {ui.prevMonth}
              </Button>
              <h3 className="font-heading text-lg font-semibold">{monthLabel}</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-10"
                onClick={() => setMonthDate(new Date(year, month + 1, 1))}
              >
                {ui.nextMonth}
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground">
              {WEEKDAYS.map((d) => (
                <div key={d} className="py-2">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDayOffset }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-20 rounded-md bg-muted/30 p-1" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const dayEvents = eventsByDay.get(dayNum) ?? [];
                return (
                  <div
                    key={dayNum}
                    className={`min-h-20 rounded-md border p-1.5 text-xs ${
                      dayEvents.length > 0 ? "border-primary/40 bg-accent/40" : "bg-background"
                    }`}
                  >
                    <span className="font-semibold">{dayNum}</span>
                    <div className="mt-1 space-y-1">
                      {dayEvents.map((ev) => (
                        <SmartLink
                          key={ev.slug}
                          href={eventPath(ev.slug)}
                          className="block truncate rounded bg-primary px-1.5 py-0.5 text-[11px] font-medium text-primary-foreground hover:bg-primary/90"
                        >
                          {ev.title}
                        </SmartLink>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {eventsByDay.size === 0 ? (
              <p className="py-2 text-center text-sm text-muted-foreground">{ui.noEventsInMonth}</p>
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
