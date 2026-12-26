// services/experience.service.js
//
// Public data for the Experience page. It reads the same content you manage in
// Admin > Experience, keeps only Published items, and turns each record into a
// simple, serializable shape.
//
// Your Experience fields may be named differently from my guesses. If something does not
// show up on the page, add your field name to the matching list in FIELD_NAMES below.

import { getContentConfig } from "@/config/admin-content";
import { listContent } from "@/services/admin-content.service";

const RESOURCE = "experience";

const FIELD_NAMES = {
  role: ["role", "title", "position", "jobTitle"],
  company: ["company", "organization", "organisation", "employer"],
  companyUrl: ["companyUrl", "companyWebsite", "website", "url", "link"],
  location: ["location", "city", "place"],
  type: ["employmentType", "type", "jobType"],
  start: ["startDate", "start", "from", "startedAt"],
  end: ["endDate", "end", "to", "endedAt"],
  current: ["current", "isCurrent", "present", "isPresent", "ongoing"],
  description: ["description", "summary", "details", "about"],
  highlights: ["highlights", "achievements", "responsibilities", "bullets"],
  technologies: ["technologies", "skills", "stack", "tools", "tech"],
};

/** The first field that has a real value. */
function pick(item, names) {
  for (const name of names) {
    const value = item?.[name];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return value;
    }
  }
  return undefined;
}

/** One entry per line, or an array. */
function toLines(value) {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
  }
  return [];
}

/** Entries separated by new lines or commas, or an array. */
function toTags(value) {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}

function toDate(value) {
  if (value === undefined || value === null || value === "") return null;
  // Firestore timestamps that were serialized as { seconds } or { _seconds }.
  const seconds = value?.seconds ?? value?._seconds;
  const date =
    typeof seconds === "number" ? new Date(seconds * 1000) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDuration(start, end) {
  if (!start) return "";
  const months =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (end.getUTCMonth() - start.getUTCMonth()) +
    1; // counts the first and last month
  if (months < 1) return "";

  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (rest > 0) parts.push(`${rest} ${rest === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

function normalize(item, config, index) {
  const startRaw = pick(item, FIELD_NAMES.start);
  const endRaw = pick(item, FIELD_NAMES.end);
  const start = toDate(startRaw);
  const end = toDate(endRaw);

  const endText = typeof endRaw === "string" ? endRaw.trim().toLowerCase() : "";
  const currentFlag = pick(item, FIELD_NAMES.current);
  const current =
    currentFlag !== undefined
      ? Boolean(currentFlag)
      : !end || endText === "present" || endText === "current";

  const effectiveEnd = current || !end ? new Date() : end;

  return {
    id: String(item.id ?? index),
    role: String(
      pick(item, FIELD_NAMES.role) ?? item[config.titleField] ?? "Role",
    ),
    company: String(pick(item, FIELD_NAMES.company) ?? ""),
    companyUrl: String(pick(item, FIELD_NAMES.companyUrl) ?? ""),
    location: String(pick(item, FIELD_NAMES.location) ?? ""),
    type: String(pick(item, FIELD_NAMES.type) ?? ""),
    // Dates that are not real dates (for example "2023") are shown as typed.
    startLabel: start
      ? monthYear.format(start)
      : typeof startRaw === "string"
        ? startRaw
        : "",
    startISO: start ? start.toISOString() : "",
    endLabel: end
      ? monthYear.format(end)
      : typeof endRaw === "string" && !current
        ? endRaw
        : "",
    endISO: end ? end.toISOString() : "",
    current,
    duration: formatDuration(start, effectiveEnd),
    description: String(pick(item, FIELD_NAMES.description) ?? ""),
    highlights: toLines(pick(item, FIELD_NAMES.highlights)),
    technologies: toTags(pick(item, FIELD_NAMES.technologies)),
    startTime: start ? start.getTime() : 0,
    order: typeof item.order === "number" ? item.order : null,
  };
}

/**
 * @returns {Promise<Array>} Published experience, newest first.
 *   Uses your "order" field first when the Experience content has one.
 */
export async function getPublishedExperience() {
  const config = getContentConfig(RESOURCE);
  const items = await listContent(config);
  const hasOrder = config.fields.some((field) => field.name === "order");

  const entries = items
    .filter((item) => item.status === "published")
    .map((item, index) => normalize(item, config, index));

  entries.sort((a, b) => {
    if (hasOrder) {
      const byOrder =
        (a.order ?? Number.POSITIVE_INFINITY) -
        (b.order ?? Number.POSITIVE_INFINITY);
      if (byOrder !== 0) return byOrder;
    }
    return b.startTime - a.startTime;
  });

  return entries;
}
