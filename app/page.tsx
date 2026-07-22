"use client";

import EntryFormDialog from "@/components/TimeEntries/EntryFormDialog";
import EntryList from "@/components/TimeEntries/EntryList";
import LoginScreen from "@/components/TimeEntries/LoginScreen";
import { useChronosSession } from "@/context/chronos-session";
import { useChronosEntries } from "@/hooks/useChronosEntries";
import { ChronosEntry } from "@/types/chronos";
import { useState } from "react";

const HomePage = () => {
  const { currentUser, isReady: sessionReady } = useChronosSession();
  const {
    entries,
    isReady: entriesReady,
    addEntry,
    updateEntry,
    deleteEntry
  } = useChronosEntries();
  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ChronosEntry | null>(null);

  if (!sessionReady || !entriesReady) return null;

  if (!currentUser) return <LoginScreen />;

  const myEntries = entries.filter((entry) => entry.userId === currentUser.id);

  const handleAdd = () => {
    setEditingEntry(null);
    setFormOpen(true);
  };

  const handleEdit = (entry: ChronosEntry) => {
    setEditingEntry(entry);
    setFormOpen(true);
  };

  const handleSubmit = (entry: ChronosEntry) => {
    if (editingEntry) {
      updateEntry(entry);
    } else {
      addEntry(entry);
    }
  };

  return (
    <>
      <EntryList
        entries={myEntries}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={deleteEntry}
      />
      <EntryFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        userId={currentUser.id}
        entry={editingEntry}
        lastProjectId={myEntries[0]?.projectId}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default HomePage;
