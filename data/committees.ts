export interface Committee {
  abbreviation: string;
  name: string;
  type: string;
  logo: string;
}

export const committeesData: Committee[] = [
  {
    abbreviation: "CCC",
    name: "Continuous Crisis Committee",
    type: "Crisis Committee",
    logo: "/images/committees/CCC.svg",
  },
  {
    abbreviation: "UNSC",
    name: "United Nations Security Council",
    type: "Security Council",
    logo: "/images/committees/UNSC.svg",
  },
  {
    abbreviation: "UNODC",
    name: "United Nations Office on Drugs and Crime",
    type: "General Assembly",
    logo: "/images/committees/UNODC.svg",
  },
  {
    abbreviation: "UNHRC",
    name: "United Nations Human Rights Council",
    type: "Human Rights",
    logo: "/images/committees/UNHRC.svg",
  },
  {
    abbreviation: "DISEC",
    name: "Disarmament and International Security Committee",
    type: "General Assembly",
    logo: "/images/committees/DISEC.svg",
  },
  {
    abbreviation: "AIPPM",
    name: "All India Political Parties Meet",
    type: "Indian Committee",
    logo: "/images/committees/AIPPM.svg",
  },
];
