import type { Period } from "@/features/portfolio/types/common";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTHS_PER_YEAR = 12;

interface PeriodDate {
  year: number;
  month?: number;
}

/** "08.2024" → { year: 2024, month: 8 }; "2019" → { year: 2019 } */
export const parsePeriodDate = (value: string) => {
  const [first = "", second] = value.split(".");

  const date: PeriodDate =
    second === undefined
      ? { year: Number(first) }
      : { month: Number(first), year: Number(second) };

  return date;
};

/** "08.2024" → "Aug 2024"; "2019" → "2019" */
export const formatPeriodDate = (value: string) => {
  const { year, month } = parsePeriodDate(value);

  return month === undefined
    ? String(year)
    : `${MONTHS[month - 1] ?? ""} ${year}`;
};

/** { start: "08.2024", end: "02.2025" } → "Aug 2024 — Feb 2025"; no end → "… — Present" */
export const formatPeriod = (period: Period, presentLabel = "Present") => {
  const end =
    period.end === undefined ? presentLabel : formatPeriodDate(period.end);

  return `${formatPeriodDate(period.start)} — ${end}`;
};

/** ISO-ish machine value for <time dateTime>: "2024-08" or "2019" */
export const periodDateTime = (value: string) => {
  const { year, month } = parsePeriodDate(value);

  return month === undefined
    ? String(year)
    : `${year}-${String(month).padStart(2, "0")}`;
};

const plural = (count: number, unit: string) => {
  if (count === 0) {
    return "";
  }

  return `${count} ${unit}${count > 1 ? "s" : ""}`;
};

/**
 * Human duration, LinkedIn-style and inclusive of both months:
 * 08.2024 → 02.2025 = "7 mos". Year-only periods return "".
 */
export const formatDuration = (period: Period, now = new Date()) => {
  const start = parsePeriodDate(period.start);

  const end =
    period.end === undefined
      ? { month: now.getMonth() + 1, year: now.getFullYear() }
      : parsePeriodDate(period.end);

  if (start.month === undefined || end.month === undefined) {
    return "";
  }

  const months =
    (end.year - start.year) * MONTHS_PER_YEAR + (end.month - start.month) + 1;

  return [
    plural(Math.floor(months / MONTHS_PER_YEAR), "yr"),
    plural(months % MONTHS_PER_YEAR, "mo"),
  ]
    .filter((part) => part !== "")
    .join(" ");
};

/** Total years since the first role, for "7+ years" copy. */
export const yearsOfExperience = (firstStart: string, now = new Date()) =>
  now.getFullYear() - parsePeriodDate(firstStart).year;

/** Decodes the base64 email/phone in USER. Call on interaction, not during SSR. */
export const decodeB64 = (value: string) => atob(value);
