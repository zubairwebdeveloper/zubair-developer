"use client";

import { Briefcase, ExternalLink, MapPin } from "lucide-react";
import { useMemo, useState } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils/cn";

const VISIBLE_HIGHLIGHTS = 3;
const MAX_FILTER_CHIPS = 10;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const isWebAddress = (value) => /^https?:\/\//i.test(value);

function ExperienceCard({ entry }) {
  const [expanded, setExpanded] = useState(false);

  const canExpand = entry.highlights.length > VISIBLE_HIGHLIGHTS;
  const shownHighlights = expanded
    ? entry.highlights
    : entry.highlights.slice(0, VISIBLE_HIGHLIGHTS);
  const hiddenCount = entry.highlights.length - VISIBLE_HIGHLIGHTS;

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-5 shadow-sm sm:p-6">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <h3 className="text-card-title">{entry.role}</h3>
          {entry.current ? (
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary ring-1 ring-primary/20">
              Current
            </span>
          ) : null}
        </div>

        {entry.company ? (
          <p className="flex items-center gap-2 text-base font-medium">
            <Briefcase
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            {isWebAddress(entry.companyUrl) ? (
              <a
                href={entry.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm underline-offset-4 hover:text-primary hover:underline",
                  focusRing,
                )}
              >
                {entry.company}
                <ExternalLink aria-hidden="true" className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              entry.company
            )}
          </p>
        ) : null}

        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {entry.startLabel ? (
            <span>
              <time dateTime={entry.startISO || undefined}>{entry.startLabel}</time>
              {" – "}
              {entry.current ? (
                "Present"
              ) : entry.endLabel ? (
                <time dateTime={entry.endISO || undefined}>{entry.endLabel}</time>
              ) : null}
              {entry.duration ? ` · ${entry.duration}` : ""}
            </span>
          ) : null}
          {entry.type ? <span>{entry.type}</span> : null}
          {entry.location ? (
            <span className="flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-3.5" />
              {entry.location}
            </span>
          ) : null}
        </p>
      </header>

      {entry.description ? (
        <p className="max-w-prose whitespace-pre-line leading-relaxed text-muted-foreground">
          {entry.description}
        </p>
      ) : null}

      {entry.highlights.length > 0 ? (
        <div className="flex flex-col gap-2">
          <ul className="flex flex-col gap-2">
            {shownHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5 text-sm leading-6">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          {canExpand ? (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className={cn(
                "w-fit rounded-md px-1 py-1 text-sm font-medium text-primary underline-offset-4 hover:underline",
                focusRing,
              )}
            >
              {expanded ? "Show less" : `Show ${hiddenCount} more`}
            </button>
          ) : null}
        </div>
      ) : null}

      {entry.technologies.length > 0 ? (
        <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
          {entry.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

/**
 * ExperienceTimeline
 *
 * @param {Array} entries  Items from getPublishedExperience().
 */
export function ExperienceTimeline({ entries }) {
  const [tech, setTech] = useState("all");

  // The technologies used most often, as filter chips.
  const filters = useMemo(() => {
    const counts = new Map();
    for (const entry of entries) {
      for (const name of new Set(entry.technologies)) {
        counts.set(name, (counts.get(name) ?? 0) + 1);
      }
    }
    return Array.from(counts, ([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, MAX_FILTER_CHIPS);
  }, [entries]);

  const visible =
    tech === "all"
      ? entries
      : entries.filter((entry) => entry.technologies.includes(tech));

  return (
    <div className="flex flex-col gap-8">
      {filters.length >= 2 ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">Show roles that used</p>
          <div
            role="group"
            aria-label="Filter by technology"
            className="flex flex-wrap gap-2"
          >
            {["all", ...filters.map((filter) => filter.name)].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={tech === name}
                onClick={() => setTech(name)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none",
                  tech === name
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  focusRing,
                )}
              >
                {name === "all" ? "All roles" : name}
              </button>
            ))}
          </div>
          <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
            Showing {visible.length} of {entries.length}{" "}
            {entries.length === 1 ? "role" : "roles"}
          </p>
        </div>
      ) : null}

      <ol
        className={cn(
          "relative flex flex-col gap-8",
          // The vertical line behind the dots
          "before:absolute before:top-3 before:bottom-3 before:left-[calc(0.75rem-0.5px)] before:w-px before:bg-border",
        )}
      >
        {visible.map((entry) => (
          <li key={entry.id} className="relative pl-10">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-6 left-0 flex size-6 items-center justify-center rounded-full border bg-card",
                entry.current ? "border-primary/40" : "border-border",
              )}
            >
              <span
                className={cn(
                  "size-2.5 rounded-full",
                  entry.current ? "bg-primary" : "bg-muted-foreground/50",
                )}
              />
            </span>
            <Reveal>
              <ExperienceCard entry={entry} />
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
