export interface AwardEntry {
  recipient: string;
  award: string;
}

export interface ConferenceAward {
  year: string;
  conference: string;
  edition?: string;
  isBestDelegation?: boolean;
  awards: AwardEntry[];
}

export const awardsData: ConferenceAward[] = [
  {
    year: "2023",
    conference: "SIBM-B",
    edition: "2023 Edition",
    isBestDelegation: true,
    awards: [
      { recipient: "Sukruthi Sanampudi", award: "Best Delegate" },
      { recipient: "Avani Dhagam", award: "Best Delegate" },
      { recipient: "Onkar Pampattiwar", award: "High Commendation" },
      { recipient: "Vignesh Palanirajan", award: "Honourable Mention" },
      { recipient: "Praniali Talanki", award: "Honourable Mention" },
      { recipient: "Abhiram Dasika", award: "Honourable Mention" },
      { recipient: "MUNSoc PESU-ECC", award: "Best Delegation Trophy" },
    ],
  },
  {
    year: "2023",
    conference: "BMSMUN Utsav Edition",
    edition: "2023 Edition",
    awards: [
      { recipient: "Abhiram Dasika", award: "Special Mention 1" },
      { recipient: "Nikhil Girish", award: "Special Mention 2" },
    ],
  },
  {
    year: "2023",
    conference: "BMSMUN",
    edition: "Annual Edition",
    awards: [
      { recipient: "Avani Dhagam", award: "Verbal Mention" },
      { recipient: "Nikhil Girish", award: "Verbal Mention" },
    ],
  },
  {
    year: "2022",
    conference: "HBTU MUN",
    edition: "2022 Edition",
    awards: [
      { recipient: "Babu B", award: "Best Delegate" },
      { recipient: "Abhiram Dasika", award: "Special Mention" },
      { recipient: "Avani Dhagam", award: "Special Mention" },
      { recipient: "Disha Kiran", award: "Verbal Mention" },
      { recipient: "Sukruthi Sanampudi", award: "Verbal Mention" },
    ],
  },
  {
    year: "2022",
    conference: "MIT-B MUN 1.0",
    edition: "Inaugural Edition",
    awards: [
      { recipient: "Divyansh Vinayak", award: "Best Delegate" },
    ],
  },
  {
    year: "2022",
    conference: "Special Parliamentary Committee - BMS",
    edition: "2022 Edition",
    awards: [
      { recipient: "Harsh Somvanshi", award: "Best Delegate" },
      { recipient: "Nikhil Girish", award: "High Commendation" },
      { recipient: "Divyansh Vinayak", award: "Special Mention" },
      { recipient: "Hemanth V", award: "Special Mention" },
    ],
  },
  {
    year: "2022",
    conference: "SLCU MUN",
    edition: "2022 Edition",
    awards: [
      { recipient: "Disha Kiran", award: "Special Mention" },
      { recipient: "Sukruthi Sanampudi", award: "Special Mention" },
      { recipient: "Onkar Pampattiwar", award: "Verbal Mention" },
    ],
  },
  {
    year: "2021",
    conference: "PeCon",
    edition: "2021 Edition",
    awards: [
      { recipient: "Divyansh Vinayak", award: "Honourable Mention" },
    ],
  },
  {
    year: "2021",
    conference: "RotaMUN 5.0",
    edition: "5th Edition",
    awards: [
      { recipient: "Harsh Somvanshi", award: "High Commendation" },
      { recipient: "Krishna Sphurthi Yandamuri", award: "Special Mention" },
      { recipient: "Abhiram Dasika", award: "Verbal Mention" },
    ],
  },
];
