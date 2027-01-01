"use client";

import React, { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { SiteConfig } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

const TOPICS = [
  "Full-time role",
  "Freelance project",
  "AI / Architecture",
  "Just saying hi",
];

export function ContactForm({ siteConfig }: { siteConfig: SiteConfig }) {
  const [topic, setTopic] = useState(TOPICS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-3xl border border-rule bg-surface p-6 space-y-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            DIRECT EMAIL
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="flex w-full items-center justify-between rounded-2xl border border-rule bg-elevated px-4 py-3 text-sm font-medium text-ink hover:border-rule-strong"
          >
            <span>{siteConfig.email}</span>
            {copied ? (
              <Check className="h-4 w-4 text-emerald-500" />
            ) : (
              <Copy className="h-4 w-4 text-ink-muted" />
            )}
          </button>
          <p className="text-xs text-ink-secondary">
            {siteConfig.availabilityText}
          </p>
        </div>
      </div>

      {/* Conversational Letter Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 rounded-3xl border border-rule bg-surface p-6 sm:p-8 space-y-6"
      >
        <div className="font-serif text-3xl text-ink">
          Hey {siteConfig.name.split(" ")[0]},
        </div>

        <div className="space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            WHAT ARE WE TALKING ABOUT?
          </div>
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  topic === t
                    ? "bg-ink text-canvas"
                    : "border border-rule bg-elevated text-ink-secondary hover:text-ink"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Your Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full rounded-xl border border-rule bg-elevated px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@company.com"
              className="w-full rounded-xl border border-rule bg-elevated px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            <label>Message</label>
            <span>{message.length} / 500</span>
          </div>
          <textarea
            required
            maxLength={500}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your timeline, goals, or role..."
            className="w-full rounded-xl border border-rule bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-emerald-500">
            {sent ? "Thanks! Your message has been received." : ""}
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-xs font-medium text-canvas hover:opacity-90"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send message</span>
          </button>
        </div>
      </form>
    </div>
  );
}
