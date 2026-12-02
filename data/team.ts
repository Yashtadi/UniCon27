export type TeamGroup = "presidents" | "core" | "members";

export interface ClubMember {
  code: string;
  name: string;
  role: string;
  group: TeamGroup;
  year: string;
  wing?: string;
}

export const teamYears = ["2026-27", "2025-26", "2024-25"] as const;

export const teamData: ClubMember[] = [
  // 2026-27 Term
  {
    code: "PR",
    name: "Office of the President",
    role: "President",
    group: "presidents",
    year: "2026-27",
    wing: "Executive Society Mandate",
  },
  {
    code: "VP",
    name: "Office of the Vice President",
    role: "Vice President",
    group: "presidents",
    year: "2026-27",
    wing: "Academic & Circuit Operations",
  },
  {
    code: "RR",
    name: "Research & RoP Chair",
    role: "Head of Training & Research",
    group: "core",
    year: "2026-27",
    wing: "Curriculum & Background Guides",
  },
  {
    code: "EV",
    name: "Editorial & Visual Chair",
    role: "Head of Media & Design",
    group: "core",
    year: "2026-27",
    wing: "Publications & Identity",
  },
  {
    code: "CO",
    name: "Campus Operations Chair",
    role: "Head of Logistics",
    group: "core",
    year: "2026-27",
    wing: "Hall Scheduling & Hospitality",
  },
  {
    code: "CS",
    name: "Crisis & Security Cohort",
    role: "Senior Delegate Corps",
    group: "members",
    year: "2026-27",
    wing: "CCC / UNSC Specialists",
  },
  {
    code: "GA",
    name: "General Assembly Cohort",
    role: "Circuit Delegate Corps",
    group: "members",
    year: "2026-27",
    wing: "DISEC / UNODC / UNHRC",
  },
  {
    code: "IC",
    name: "Indian Councils Cohort",
    role: "Parliamentary Corps",
    group: "members",
    year: "2026-27",
    wing: "AIPPM & Constitutional Law",
  },

  // 2025-26 Term
  {
    code: "PR",
    name: "2025-26 Society Presidency",
    role: "President",
    group: "presidents",
    year: "2025-26",
    wing: "Executive Mandate",
  },
  {
    code: "VP",
    name: "2025-26 Vice Presidency",
    role: "Vice President",
    group: "presidents",
    year: "2025-26",
    wing: "Circuit Representation",
  },
  {
    code: "TR",
    name: "2025-26 Training Directorate",
    role: "Head of Training",
    group: "core",
    year: "2025-26",
    wing: "Delegate Bootcamps",
  },
  {
    code: "DC",
    name: "2025-26 Traveling Delegation",
    role: "Society Contingent",
    group: "members",
    year: "2025-26",
    wing: "Bengaluru & National Circuit",
  },

  // 2024-25 Term
  {
    code: "PR",
    name: "2024-25 Society Presidency",
    role: "President",
    group: "presidents",
    year: "2024-25",
    wing: "Executive Mandate",
  },
  {
    code: "VP",
    name: "2024-25 Vice Presidency",
    role: "Vice President",
    group: "presidents",
    year: "2024-25",
    wing: "Conference Planning",
  },
  {
    code: "RS",
    name: "2024-25 Research Directorate",
    role: "Head of Research",
    group: "core",
    year: "2024-25",
    wing: "Foreign Policy Briefings",
  },
  {
    code: "DC",
    name: "2024-25 Traveling Delegation",
    role: "Society Contingent",
    group: "members",
    year: "2024-25",
    wing: "Inter-Collegiate Debating",
  },
];
