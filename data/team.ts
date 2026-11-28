export type TeamGroup = "presidents" | "core" | "members";

export interface ClubMember {
  name: string;
  role: string;
  group: TeamGroup;
  year: string;
  photo?: string;
}

export const teamYears = ["2026–27", "2025–26", "2024–25"] as const;

export const teamData: ClubMember[] = [
  // —— 2026–27 ——
  {
    name: "President Name",
    role: "President",
    group: "presidents",
    year: "2026–27",
  },
  {
    name: "Vice President Name",
    role: "Vice President",
    group: "presidents",
    year: "2026–27",
  },
  {
    name: "Core Member 1",
    role: "Head of Training & Research",
    group: "core",
    year: "2026–27",
  },
  {
    name: "Core Member 2",
    role: "Head of Media & Design",
    group: "core",
    year: "2026–27",
  },
  {
    name: "Core Member 3",
    role: "Head of Logistics & Ops",
    group: "core",
    year: "2026–27",
  },
  {
    name: "Club Member 1",
    role: "Senior Delegate",
    group: "members",
    year: "2026–27",
  },
  {
    name: "Club Member 2",
    role: "Delegate",
    group: "members",
    year: "2026–27",
  },
  {
    name: "Club Member 3",
    role: "Delegate",
    group: "members",
    year: "2026–27",
  },

  // —— 2025–26 ——
  {
    name: "President (2025–26)",
    role: "President",
    group: "presidents",
    year: "2025–26",
  },
  {
    name: "Vice President (2025–26)",
    role: "Vice President",
    group: "presidents",
    year: "2025–26",
  },
  {
    name: "Core Lead (2025–26)",
    role: "Head of Training",
    group: "core",
    year: "2025–26",
  },
  {
    name: "Member (2025–26)",
    role: "Club Member",
    group: "members",
    year: "2025–26",
  },

  // —— 2024–25 ——
  {
    name: "President (2024–25)",
    role: "President",
    group: "presidents",
    year: "2024–25",
  },
  {
    name: "Vice President (2024–25)",
    role: "Vice President",
    group: "presidents",
    year: "2024–25",
  },
  {
    name: "Core Lead (2024–25)",
    role: "Head of Research",
    group: "core",
    year: "2024–25",
  },
  {
    name: "Member (2024–25)",
    role: "Club Member",
    group: "members",
    year: "2024–25",
  },
];
