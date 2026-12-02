/**
 * data/config.ts - Central site configuration.
 * Change dates, venue, or links here and they update across all pages automatically.
 */

export const siteConfig = {
  // Society identity
  clubName: "MUNSoc PESU-ECC",
  motto: "Ad Astra per Aspera",
  foundedYear: 2019,
  socials: {
    instagram: "https://www.instagram.com/munsoc_pesuecc/",
    email: "unicon.pesu@gmail.com",
  },

  // UniCon 27 Event Details
  event: {
    name: "UniCon 2027",
    fullName: "United Conference 2027",
    edition: 27,
    dates: {
      startDate: "February 6, 2027",
      endDate: "February 7, 2027",
      targetDate: new Date("2027-02-06T08:30:00+05:30"),
    },
    venue: {
      name: "PES University, Electronic City Campus",
      address: "Hosur Road, 1km before Electronic City, Konappana Agrahara, Bengaluru, Karnataka 560100",
      mapUrl: "https://maps.app.goo.gl/PESUniversityECC",
    },
    dressCode: {
      day1: "Indian Formals",
      day2: "Western Formals",
    },
  },

  // Delegate Resources (Google Drive & Policy Links)
  resources: {
    backgroundGuidesUrl: "", // Paste your Google Drive folder URL for committee background guides
    equityPolicyUrl: "", // Paste your Equity & Conduct Policy PDF / Drive URL
  },

  // Registration Settings (Approach 1: Direct link to Razorpay Payment Page)
  registration: {
    isOpen: false, // Set to true when registrations go live
    delegateUrl: "", // Paste your Razorpay Delegate link here when ready
    delegationUrl: "", // Paste your Razorpay Delegation link here when ready
    delegationQuota: {
      min: 10,
      max: 30,
      minPerCommittee: 1,
    },
  },
} as const;
