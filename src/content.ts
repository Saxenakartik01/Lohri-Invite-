/**
 * Event details and the main invitation copy live here so they can be
 * edited in one place.
 */
export const event = {
  // Screen 1 — cover
  inviteLines: ["You are cordially", "invited to celebrate"],
  title: "Lohri",
  joinLabel: "Swipe to Join",

  // Screen 2 — details
  headline: ["CELEBRATE", "THE WARMTH OF", "LOHRI"],
  day: "SATURDAY",
  date: "11 JAN 20XX",
  time: "07:00 PM",
  timeNote: "onwards",
  venue: "Grand Celebration Lawn",
  city: "New Delhi",
  rsvpLabel: "RSVP Now",

  // Screen 3 — traditions
  traditionsTitle: "Lohri Traditions",
  traditionsTagline: "A Festival of Happiness",
  traditionsBody: ["A festival that brings people together,", "celebrates harvest and spreads joy."],
  highlightsTitle: "Event Highlights",
  /** One entry per card; each inner item is a line of the label. */
  highlights: [["Bonfire"], ["Bhangra", "Dance"], ["Traditional", "Delights"], ["Festive", "Music &", "Dhol"]],

  // Screen 4 — blessings
  honoree: "RUDRA\u2019S",
  honoreeName: "Rudra",
  occasion: "FIRST LOHRI",
  occasionDate: "on 10th January",
  blessingsPrompt: "Send Wishes & Blessings",
  signOff: "Designed by PatrikaStudio",
  creditUrl: "https://patrikastudio.com/",
} as const;
