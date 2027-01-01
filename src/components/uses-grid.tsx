"use client";

import React, { useState } from "react";
import { UseCategory, UseItem } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

type Filter = "All" | UseCategory;

export function UsesGrid({ items }: { items: UseItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered =
    filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {(["All", "Hardware", "Dev", "CLI", "Apps"] as Filter[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              filter === cat
                ? "bg-ink text-canvas"
                : "border border-rule bg-surface text-ink-secondary hover:text-ink"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-rule bg-surface p-5 transition-colors hover:border-rule-strong"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-rule bg-elevated px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {item.category}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">
                  {item.spec}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl text-ink">{item.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
