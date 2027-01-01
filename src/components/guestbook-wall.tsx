"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { GuestbookEntry } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

export function GuestbookWall({
  initialEntries,
}: {
  initialEntries: GuestbookEntry[];
}) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(initialEntries);
  const [author, setAuthor] = useState("");
  const [handle, setHandle] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newEntry: GuestbookEntry = {
      id: `local-${Date.now()}`,
      author: author.trim(),
      handle: handle.trim() || "@visitor",
      message: message.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      accent: "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-300/40",
      rotation: Math.random() > 0.5 ? 1 : -1,
    };

    setEntries([newEntry, ...entries]);
    setAuthor("");
    setHandle("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-10">
      {/* Post Card Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-rule bg-surface p-6 sm:p-8"
      >
        <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
          POST CARD · LEAVE YOUR MARK
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name"
            required
            className="rounded-xl border border-rule bg-elevated px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-blue-500 focus:outline-none"
          />
          <input
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            placeholder="@handle or role (optional)"
            className="rounded-xl border border-rule bg-elevated px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-blue-500 focus:outline-none"
          />
        </div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Say hello or leave a note on the wall..."
          rows={3}
          required
          className="mt-4 w-full rounded-xl border border-rule bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-blue-500 focus:outline-none"
        />
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-emerald-500">
            {submitted ? "Note pinned to the wall!" : ""}
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-medium text-canvas hover:opacity-90"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Pin note</span>
          </button>
        </div>
      </form>

      {/* Wall Grid */}
      {entries.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <div
              key={entry.id}
              style={{ transform: `rotate(${entry.rotation}deg)` }}
              className={cn(
                "rounded-2xl border p-5 text-zinc-900 dark:text-zinc-100 shadow-sm transition-transform hover:rotate-0",
                entry.accent
              )}
            >
              <p className="text-sm leading-relaxed">{entry.message}</p>
              <div className="mt-4 flex items-center justify-between border-t border-black/10 dark:border-white/10 pt-3 text-xs">
                <div>
                  <div className="font-medium">{entry.author}</div>
                  <div className="opacity-70">{entry.handle}</div>
                </div>
                <span className="font-mono text-[10px] opacity-60">
                  {entry.createdAt}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-rule-strong bg-surface/60 p-10 text-center text-sm text-ink-secondary">
          No notes yet — be the first to leave one above.
        </div>
      )}
    </div>
  );
}
