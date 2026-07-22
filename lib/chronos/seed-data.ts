import { ChronosClient, ChronosEntry, ChronosProject, ChronosUser } from "@/types/chronos";

// Seeded from the Chronos kickoff meeting and product notes in the KB
// (layer-1-product/raw-inputs). Mock login has no auth — this is the
// full pickable roster of employees.
export const SEED_USERS: ChronosUser[] = [
  { id: "user-lu", name: "Lu Fernandez", initials: "LF" },
  { id: "user-diego", name: "Diego Perez", initials: "DP" },
  { id: "user-sofia", name: "Sofia Ruiz", initials: "SR" },
  { id: "user-nacho", name: "Nacho Dominguez", initials: "ND" }
];

export const SEED_CLIENTS: ChronosClient[] = [
  { id: "client-acme", name: "Acme Corp" },
  { id: "client-northwind", name: "Northwind" },
  { id: "client-globex", name: "Globex" }
];

export const SEED_PROJECTS: ChronosProject[] = [
  {
    id: "project-acme-website",
    name: "Acme Website Redesign",
    clientId: "client-acme",
    isInternal: false,
    billableDefault: true
  },
  {
    id: "project-acme-mobile",
    name: "Acme Mobile App",
    clientId: "client-acme",
    isInternal: false,
    billableDefault: true
  },
  {
    id: "project-northwind-dashboard",
    name: "Northwind Dashboard",
    clientId: "client-northwind",
    isInternal: false,
    billableDefault: true
  },
  {
    id: "project-globex-onboarding",
    name: "Globex Onboarding",
    clientId: "client-globex",
    isInternal: false,
    billableDefault: true
  },
  {
    id: "project-db90-ops",
    name: "DB90 Ops",
    clientId: null,
    isInternal: true,
    billableDefault: false
  },
  {
    id: "project-db90-growth",
    name: "DB90 Growth",
    clientId: null,
    isInternal: true,
    billableDefault: false
  }
];

export const SEED_ENTRIES: ChronosEntry[] = [
  {
    id: "entry-1",
    userId: "user-lu",
    projectId: "project-acme-website",
    date: "2026-07-20",
    hours: 4,
    description: "Homepage hero section revisions from client feedback",
    billable: true,
    tags: ["design"]
  },
  {
    id: "entry-2",
    userId: "user-lu",
    projectId: "project-acme-website",
    date: "2026-07-20",
    hours: 2.5,
    description: "Component review with dev team",
    billable: true,
    tags: []
  },
  {
    id: "entry-3",
    userId: "user-lu",
    projectId: "project-db90-growth",
    date: "2026-07-21",
    hours: 1.5,
    description: "Internal brand refresh moodboard",
    billable: false,
    tags: ["internal"]
  },
  {
    id: "entry-4",
    userId: "user-lu",
    projectId: "project-northwind-dashboard",
    date: "2026-07-22",
    hours: 3.25,
    description: "Chart component states and empty states",
    billable: true,
    tags: ["design", "dashboard"]
  }
];
