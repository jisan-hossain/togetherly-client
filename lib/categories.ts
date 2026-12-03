export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Health",
  "Community",
  "Fundraiser",
  "Other",
] as const;

/** Backwards-compatible alias used by older imports. */
export const CATEGORIES = EVENT_TYPES;

export type EventType = (typeof EVENT_TYPES)[number];

export function categoryOf(value?: string | null): string {
  return value?.trim() || "Community";
}
