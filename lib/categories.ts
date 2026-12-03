export const CATEGORIES = [
  "Community",
  "Outdoors",
  "Learning",
  "Music",
  "Wellness",
  "Food",
] as const;

export type Category = (typeof CATEGORIES)[number];

export function categoryOf(value?: string | null): string {
  return value?.trim() || "Other";
}
