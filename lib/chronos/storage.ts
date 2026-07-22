import { ChronosEntry } from "@/types/chronos";
import { SEED_ENTRIES } from "@/lib/chronos/seed-data";

const ENTRIES_KEY = "chronos:entries";
const CURRENT_USER_KEY = "chronos:current-user";

export function loadEntries(): ChronosEntry[] {
  const raw = window.localStorage.getItem(ENTRIES_KEY);
  if (!raw) return SEED_ENTRIES;
  return JSON.parse(raw) as ChronosEntry[];
}

export function saveEntries(entries: ChronosEntry[]) {
  window.localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

export function loadCurrentUserId(): string | null {
  return window.localStorage.getItem(CURRENT_USER_KEY);
}

export function saveCurrentUserId(userId: string) {
  window.localStorage.setItem(CURRENT_USER_KEY, userId);
}

export function clearCurrentUserId() {
  window.localStorage.removeItem(CURRENT_USER_KEY);
}
