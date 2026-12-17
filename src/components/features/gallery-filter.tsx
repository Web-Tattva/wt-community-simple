"use client";

import { useMemo, useState } from "react";

import { Badge, Image } from "@/components/primitives";
import type { GalleryItem } from "@/lib/schema";

export function GalleryFilter({
  items,
  allLabel,
}: {
  items: GalleryItem[];
  allLabel: string;
}) {
  const [selected, setSelected] = useState("all");

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(items.map((i) => i.category)))],
    [items],
  );

  const visible = useMemo(
    () => (selected === "all" ? items : items.filter((i) => i.category === selected)),
    [items, selected],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
              selected === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background hover:bg-accent"
            }`}
          >
            {cat === "all" ? allLabel : cat}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <figure key={item.src} className="group overflow-hidden rounded-xl border bg-card">
            <div className="relative aspect-[3/2] overflow-hidden bg-muted">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <figcaption className="space-y-1.5 p-4">
              <Badge variant="secondary">{item.category}</Badge>
              {item.caption ? <p className="text-sm text-muted-foreground">{item.caption}</p> : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
