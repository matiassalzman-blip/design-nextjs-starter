"use client";

import { loadEntries, saveEntries } from "@/lib/chronos/storage";
import { ChronosEntry } from "@/types/chronos";
import { useEffect, useState } from "react";

export function useChronosEntries() {
  const [entries, setEntries] = useState<ChronosEntry[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // One-time read of localStorage on mount — window isn't available during SSR,
    // so this can't be a lazy useState initializer.
    const loaded = loadEntries();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEntries(loaded);
    setIsReady(true);
  }, []);

  const addEntry = (entry: ChronosEntry) => {
    const next = [entry, ...entries];
    setEntries(next);
    saveEntries(next);
  };

  const updateEntry = (entry: ChronosEntry) => {
    const next = entries.map((e) => (e.id === entry.id ? entry : e));
    setEntries(next);
    saveEntries(next);
  };

  const deleteEntry = (entryId: string) => {
    const next = entries.filter((e) => e.id !== entryId);
    setEntries(next);
    saveEntries(next);
  };

  return { entries, isReady, addEntry, updateEntry, deleteEntry };
}
