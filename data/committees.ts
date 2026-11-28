export interface Committee {
  abbreviation: string;
  name: string;
  description: string;
  badge?: string;
}

export const committeesData: Committee[] = [
  {
    abbreviation: "CCC",
    name: "Continuous Crisis Committee",
    description:
      "A fast-paced, fluid simulation where delegates navigate real-time escalating crises, strategic covert directives, and high-stakes decision-making under intense pressure.",
    badge: "Crisis Simulation",
  },
  {
    abbreviation: "UNSC",
    name: "United Nations Security Council",
    description:
      "The premier organ of the UN charged with the maintenance of international peace and security. Delegates deliberate over armed conflict, peacekeeping mandates, and binding resolutions.",
    badge: "Security & Peace",
  },
  {
    abbreviation: "UNODC",
    name: "United Nations Office on Drugs and Crime",
    description:
      "Combating transnational organized crime, illicit trafficking, corruption, and terrorism through global legal cooperation, enforcement standards, and criminal justice reform.",
    badge: "Justice & Crime",
  },
  {
    abbreviation: "UNHRC",
    name: "United Nations Human Rights Council",
    description:
      "Promoting and protecting civil, political, economic, social, and cultural rights worldwide, addressing human rights violations, and recommending multilateral humanitarian protections.",
    badge: "Human Rights",
  },
  {
    abbreviation: "DISEC",
    name: "Disarmament and International Security Committee",
    description:
      "The First Committee of the UN General Assembly dealing with disarmament, non-proliferation of weapons of mass destruction, military expenditures, and regional security treaties.",
    badge: "Disarmament",
  },
  {
    abbreviation: "AIPPM",
    name: "All India Political Parties Meet",
    description:
      "A dynamic simulation of Indian parliamentary deliberation and multi-party consensus building on pressing constitutional, socio-political, and national policy matters.",
    badge: "Indian Polity",
  },
];
