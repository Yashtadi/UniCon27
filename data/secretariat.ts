export interface SecretariatMember {
  name: string;
  role: string;
  portfolio: string;
  initials: string;
}

export const secretariatData: SecretariatMember[] = [
  {
    name: "Secretary-General",
    role: "Secretary-General",
    portfolio: "UniCon 2027 Secretariat",
    initials: "SG",
  },
  {
    name: "Deputy Secretary-General",
    role: "Deputy Secretary-General",
    portfolio: "UniCon 2027 Secretariat",
    initials: "DSG",
  },
  {
    name: "Director-General",
    role: "Director-General",
    portfolio: "Conference Operations",
    initials: "DG",
  },
  {
    name: "USG Delegate Affairs",
    role: "Under-Secretary-General",
    portfolio: "Delegate & Contingent Affairs",
    initials: "DA",
  },
  {
    name: "USG Substantive Affairs",
    role: "Under-Secretary-General",
    portfolio: "EB Coordination & RoP",
    initials: "SA",
  },
  {
    name: "USG Logistics & Tech",
    role: "Under-Secretary-General",
    portfolio: "Logistics, Web & Digital Infra",
    initials: "LT",
  },
];
