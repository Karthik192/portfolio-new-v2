import React from "react";
import { Check } from "lucide-react";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { cn } from "@/lib/utils";

export default async function BucketListPage() {
  const { bucketList } = await getPortfolioData();
  const doneCount = bucketList.filter((i) => i.done).length;
  const todoCount = bucketList.length - doneCount;

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="ROADMAP" dotColor="bg-blue-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Milestones & <span className="italic text-gradient-blue">Goals</span>
        </h1>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-1.5 font-mono text-xs text-ink-secondary">
          <span className="text-emerald-500 font-semibold">{doneCount} down</span>
          <span>·</span>
          <span>{todoCount} to go</span>
        </div>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <div className="divide-y divide-rule rounded-3xl border border-rule bg-surface">
          {bucketList.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 p-5 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border",
                    item.done
                      ? "border-blue-500 bg-blue-500 text-white"
                      : "border-rule-strong bg-elevated"
                  )}
                >
                  {item.done && <Check className="h-3.5 w-3.5" />}
                </div>
                <div>
                  <div
                    className={cn(
                      "text-sm sm:text-base font-medium",
                      item.done ? "line-through text-ink-muted" : "text-ink"
                    )}
                  >
                    {item.title}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {item.category}
                  </div>
                </div>
              </div>

              {item.done && item.doneDate && (
                <span className="font-mono text-xs italic text-blue-500">
                  done, {item.doneDate}
                </span>
              )}
            </div>
          ))}
        </div>
      </ArchitecturalSection>
    </>
  );
}
