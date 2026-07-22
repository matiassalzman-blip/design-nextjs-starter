"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { SEED_CLIENTS, SEED_PROJECTS } from "@/lib/chronos/seed-data";
import { ChronosEntry } from "@/types/chronos";
import { PencilIcon, PlusIcon, TrashIcon } from "lucide-react";
import { useState } from "react";

function projectLabel(projectId: string) {
  const project = SEED_PROJECTS.find((p) => p.id === projectId);
  if (!project) return "Unknown project";
  if (project.isInternal) return project.name;
  const client = SEED_CLIENTS.find((c) => c.id === project.clientId);
  return `${client?.name ?? "Unknown client"} · ${project.name}`;
}

function formatDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function startOfWeek(date: Date) {
  const day = date.getDay();
  const diff = (day === 0 ? -6 : 1) - day; // week starts Monday
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function weekTotal(entries: ChronosEntry[]) {
  const monday = startOfWeek(new Date());
  return entries
    .filter((entry) => new Date(`${entry.date}T00:00:00`) >= monday)
    .reduce((sum, entry) => sum + entry.hours, 0);
}

interface EntryListProps {
  entries: ChronosEntry[];
  onAdd: () => void;
  onEdit: (entry: ChronosEntry) => void;
  onDelete: (entryId: string) => void;
}

const EntryList = ({ entries, onAdd, onEdit, onDelete }: EntryListProps) => {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const sortedEntries = [...entries].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="loop-main-content space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>My time entries</h1>
          <p className="text-sm text-muted-foreground">
            This week:{" "}
            <span className="font-medium text-foreground">
              {weekTotal(entries)}h
            </span>
          </p>
        </div>
        <Button onClick={onAdd}>
          <PlusIcon data-icon="inline-start" />
          Add entry
        </Button>
      </div>

      {sortedEntries.length === 0 ? (
        <div className="loop-card flex flex-col items-center gap-3 py-12 text-center">
          <p className="font-medium">No entries yet</p>
          <p className="text-sm text-muted-foreground">
            Log the work you did today — it only takes a few seconds.
          </p>
          <Button onClick={onAdd}>
            <PlusIcon data-icon="inline-start" />
            Add your first entry
          </Button>
        </div>
      ) : (
        <div className="loop-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Billable</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{formatDate(entry.date)}</TableCell>
                  <TableCell>{projectLabel(entry.projectId)}</TableCell>
                  <TableCell>{entry.hours}h</TableCell>
                  <TableCell>
                    <Badge variant={entry.billable ? "default" : "secondary"}>
                      {entry.billable ? "Billable" : "Non-billable"}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate whitespace-normal">
                    {entry.description}
                    {entry.tags.length > 0 && (
                      <span className="ml-2 space-x-1">
                        {entry.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="align-middle"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onEdit(entry)}
                    >
                      <PencilIcon />
                      <span className="sr-only">Edit entry</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setPendingDeleteId(entry.id)}
                    >
                      <TrashIcon />
                      <span className="sr-only">Delete entry</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <AlertDialog
        open={pendingDeleteId !== null}
        onOpenChange={(open) => !open && setPendingDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this entry?</AlertDialogTitle>
            <AlertDialogDescription>
              This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pendingDeleteId) onDelete(pendingDeleteId);
                setPendingDeleteId(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default EntryList;
