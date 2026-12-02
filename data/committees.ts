export interface Committee {
  index: string;
  abbreviation: string;
  name: string;
  type: string;
  track: string;
  quorum: string;
  mandate: string;
  logo: string;
  seed: number;
}

export const committeesData: Committee[] = [
  {
    index: "01",
    abbreviation: "CCC",
    name: "Continuous Crisis Committee",
    type: "Crisis Committee",
    track: "Dual-Cabinet Real-Time Directives",
    quorum: "24 Delegates | Fast-Paced",
    mandate:
      "Fluid directive drafting, covert portfolios, and cascading security updates where every communiqué alters floor reality.",
    logo: "/images/committees/CCC.svg",
    seed: 1.2,
  },
  {
    index: "02",
    abbreviation: "UNSC",
    name: "United Nations Security Council",
    type: "Security Council",
    track: "Charter Chapter VII & Veto Dynamics",
    quorum: "15 Members | High Stakes",
    mandate:
      "Draft enforceable mandates, peacekeeping authorizations, and multilateral sanction frameworks under P5 scrutiny.",
    logo: "/images/committees/UNSC.svg",
    seed: 2.4,
  },
  {
    index: "03",
    abbreviation: "UNODC",
    name: "United Nations Office on Drugs and Crime",
    type: "General Assembly",
    track: "Transnational Enforcement & Law",
    quorum: "45+ Delegations | Consensus Track",
    mandate:
      "Coordinate cross-border financial intelligence, maritime interdiction treaties, and counter-trafficking jurisdiction.",
    logo: "/images/committees/UNODC.svg",
    seed: 3.6,
  },
  {
    index: "04",
    abbreviation: "UNHRC",
    name: "United Nations Human Rights Council",
    type: "Human Rights",
    track: "International Humanitarian Charter",
    quorum: "45+ Delegations | Treaty Review",
    mandate:
      "Examine accountability mechanisms, displaced population protections, and digital civil liberties across sovereign borders.",
    logo: "/images/committees/UNHRC.svg",
    seed: 4.8,
  },
  {
    index: "05",
    abbreviation: "DISEC",
    name: "Disarmament and International Security Committee",
    type: "General Assembly",
    track: "First Committee Non-Proliferation",
    quorum: "50+ Delegations | Technical RoP",
    mandate:
      "Regulate dual-use export controls, orbital demilitarization, and autonomous weapons governance across rival alliances.",
    logo: "/images/committees/DISEC.svg",
    seed: 6.1,
  },
  {
    index: "06",
    abbreviation: "AIPPM",
    name: "All India Political Parties Meet",
    type: "Indian Committee",
    track: "Constitutional Parliamentary Floor",
    quorum: "40+ Portfolios | Legislative Debate",
    mandate:
      "Reconcile federal-state priorities, parliamentary coalition arithmetic, and national statutory reform on an open floor.",
    logo: "/images/committees/AIPPM.svg",
    seed: 7.4,
  },
];
