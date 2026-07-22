export interface ChronosUser {
  id: string;
  name: string;
  initials: string;
}

export interface ChronosClient {
  id: string;
  name: string;
}

export interface ChronosProject {
  id: string;
  name: string;
  clientId: string | null;
  isInternal: boolean;
  billableDefault: boolean;
}

export interface ChronosEntry {
  id: string;
  userId: string;
  projectId: string;
  date: string; // ISO date, e.g. "2026-07-21"
  hours: number; // quarter-hour increments
  description: string;
  billable: boolean;
  tags: string[];
}
