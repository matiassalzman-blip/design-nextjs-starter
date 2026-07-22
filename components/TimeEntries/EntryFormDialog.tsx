"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SEED_CLIENTS, SEED_PROJECTS } from "@/lib/chronos/seed-data";
import { ChronosEntry } from "@/types/chronos";
import { useState } from "react";

const HOURS_STEP = 0.25;
const HOURS_SANITY_WARNING = 12;

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function isQuarterHourIncrement(hours: number) {
  return Math.round(hours / HOURS_STEP) === hours / HOURS_STEP;
}

interface EntryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  entry?: ChronosEntry | null;
  lastProjectId?: string;
  onSubmit: (entry: ChronosEntry) => void;
}

interface FormErrors {
  projectId?: string;
  hours?: string;
  description?: string;
}

const EntryFormDialog = ({
  open,
  onOpenChange,
  userId,
  entry,
  lastProjectId,
  onSubmit
}: EntryFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {/* Keyed on the entry (or "new") so switching between add/edit — or
            between two different entries — mounts a fresh form instance
            with the right initial values, instead of syncing via effect. */}
        <EntryForm
          key={entry?.id ?? "new"}
          userId={userId}
          entry={entry}
          lastProjectId={lastProjectId}
          onSubmit={(nextEntry) => {
            onSubmit(nextEntry);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};

interface EntryFormProps {
  userId: string;
  entry?: ChronosEntry | null;
  lastProjectId?: string;
  onSubmit: (entry: ChronosEntry) => void;
}

const EntryForm = ({
  userId,
  entry,
  lastProjectId,
  onSubmit
}: EntryFormProps) => {
  const isEditing = Boolean(entry);
  const initialProjectId =
    entry?.projectId ?? lastProjectId ?? SEED_PROJECTS[0].id;
  const initialProject = SEED_PROJECTS.find((p) => p.id === initialProjectId);

  const [date, setDate] = useState(entry?.date ?? todayIsoDate());
  const [projectId, setProjectId] = useState(initialProjectId);
  const [hours, setHours] = useState(entry ? String(entry.hours) : "");
  const [description, setDescription] = useState(entry?.description ?? "");
  const [billable, setBillable] = useState(
    entry?.billable ?? initialProject?.billableDefault ?? true
  );
  const [tagsInput, setTagsInput] = useState(entry?.tags.join(", ") ?? "");
  const [errors, setErrors] = useState<FormErrors>({});

  const handleProjectChange = (nextProjectId: string) => {
    setProjectId(nextProjectId);
    const project = SEED_PROJECTS.find((p) => p.id === nextProjectId);
    if (project && !isEditing) {
      setBillable(project.billableDefault);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!projectId) {
      nextErrors.projectId = "Pick a project.";
    }

    const parsedHours = Number(hours);
    if (!hours.trim() || Number.isNaN(parsedHours) || parsedHours <= 0) {
      nextErrors.hours = "Enter hours greater than 0.";
    } else if (!isQuarterHourIncrement(parsedHours)) {
      nextErrors.hours = "Hours must be in 0.25 increments.";
    }

    if (description.trim().length < 3) {
      nextErrors.description = "Description must be at least 3 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    onSubmit({
      id: entry?.id ?? `entry-${Date.now()}`,
      userId,
      projectId,
      date,
      hours: Number(hours),
      description: description.trim(),
      billable,
      tags
    });
  };

  const parsedHours = Number(hours);
  const showHoursWarning =
    !errors.hours &&
    !Number.isNaN(parsedHours) &&
    parsedHours > HOURS_SANITY_WARNING;

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>{isEditing ? "Edit entry" : "Add entry"}</DialogTitle>
        <DialogDescription>
          Log the hours you spent on a project.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-4">
        <div className="space-y-1.5">
          <Label htmlFor="entry-date">Date</Label>
          <Input
            id="entry-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="entry-project">Project</Label>
          <Select value={projectId} onValueChange={handleProjectChange}>
            <SelectTrigger
              id="entry-project"
              className="w-full"
              aria-invalid={Boolean(errors.projectId)}
            >
              <SelectValue placeholder="Select a project" />
            </SelectTrigger>
            <SelectContent>
              {SEED_CLIENTS.map((client) => (
                <SelectGroup key={client.id}>
                  <SelectLabel>{client.name}</SelectLabel>
                  {SEED_PROJECTS.filter((p) => p.clientId === client.id).map(
                    (project) => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name}
                      </SelectItem>
                    )
                  )}
                </SelectGroup>
              ))}
              <SelectGroup>
                <SelectLabel>Internal</SelectLabel>
                {SEED_PROJECTS.filter((p) => p.isInternal).map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          {errors.projectId && (
            <p className="text-xs text-destructive">{errors.projectId}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="entry-hours">Hours</Label>
          <Input
            id="entry-hours"
            type="number"
            step={HOURS_STEP}
            min={HOURS_STEP}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            placeholder="e.g. 2.5"
            aria-invalid={Boolean(errors.hours)}
          />
          {errors.hours && (
            <p className="text-xs text-destructive">{errors.hours}</p>
          )}
          {showHoursWarning && (
            <p className="text-xs text-muted-foreground">
              That&apos;s more than {HOURS_SANITY_WARNING}h in one entry —
              double check it.
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="entry-description">Description</Label>
          <Textarea
            id="entry-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What did you work on?"
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description && (
            <p className="text-xs text-destructive">{errors.description}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="entry-billable">Billable</Label>
            <p className="text-xs text-muted-foreground">
              Defaults from the project, override if needed.
            </p>
          </div>
          <Switch
            id="entry-billable"
            checked={billable}
            onCheckedChange={setBillable}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="entry-tags">Tags</Label>
          <Input
            id="entry-tags"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="design, internal (comma separated, optional)"
          />
        </div>
      </div>

      <DialogFooter>
        <Button type="submit">
          {isEditing ? "Save changes" : "Add entry"}
        </Button>
      </DialogFooter>
    </form>
  );
};

export default EntryFormDialog;
