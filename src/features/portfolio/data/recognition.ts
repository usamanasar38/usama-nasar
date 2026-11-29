import type { RecognitionEntry } from "@/features/portfolio/types/recognition";

import { CERTIFICATIONS } from "./certifications";
import { OPEN_SOURCE } from "./open-source";

/** Entry keys shown first, in this order. */
export const RECOGNITION_PINNED_KEYS = ["open-source:continue-dev"];

const toTime = (date?: string) => {
  if (date === undefined || date === "") {
    return 0;
  }

  const [y, m = "01", d = "01"] = date.split("-");

  return Date.UTC(Number(y), Number(m) - 1, Number(d));
};

const pinFirst = (entries: RecognitionEntry[], keys: string[]) => {
  const pinnedKeys = new Set(keys);

  const pinned = keys.flatMap((key) =>
    entries.filter((entry) => entry.key === key)
  );

  return [...pinned, ...entries.filter((entry) => !pinnedKeys.has(entry.key))];
};

const openSourceEntries = OPEN_SOURCE.map(
  (contribution) =>
    ({
      contribution,
      key: `open-source:${contribution.id}`,
      kind: "open-source",
    }) satisfies RecognitionEntry
);

const certificateEntries = CERTIFICATIONS.map(
  (credential) =>
    ({
      credential,
      date: credential.issueDate,
      key: `certificate:${credential.title}`,
      kind: "certificate",
    }) satisfies RecognitionEntry
);

const ALL_ENTRIES: RecognitionEntry[] = [
  ...openSourceEntries,
  ...certificateEntries,
];

/** Certifications and open-source work in one list, newest first. */
export const RECOGNITION_BY_DATE = ALL_ENTRIES.toSorted(
  (a, b) => toTime(b.date) - toTime(a.date)
);

/** Home page order: pinned entries first, then the rest newest first. */
export const RECOGNITION = pinFirst(
  RECOGNITION_BY_DATE,
  RECOGNITION_PINNED_KEYS
);
