/* config.js: the only file you need to edit for business settings. */
'use strict';
const CONFIG = {
  brandName: "Neon Adda",
  tagline: "Fourteen stations. One night. Bring the squad.",
  refPrefix: "GL",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, is a station free right now?",
  currency: "৳",
  contact: { phone: "01817807594", email: "play@neonadda.example", address: "Level 3, Road 12, Dhanmondi, Dhaka 1209", hours: "Every day, 12:00–02:00" },
  mapUrl: "https://www.openstreetmap.org/search?query=Dhanmondi%20Dhaka",
  booking: {
    minHours: 1, maxHours: 6, openTime: "12:00", closeTime: "02:00",   // a close time earlier than the open time means the next morning
    slotMinutes: 60, leadMinutes: 30, maxDaysAhead: 14,
    studentDiscountPercent: 20, studentWindow: { from: "12:00", to: "16:00", weekdays: [0, 1, 2, 3, 4] }   // 0 = Sunday
  },
  extras: { controller: 50, headset: 0 },                              // price for one session
  board: { demo: true, refreshSeconds: 45 },                           // demo: false shows "state" and "freeAt" from data.js as you typed them
  storageKeys: { draft: "gl.draft.v1", cart: "gl.cart.v1", profile: "gl.profile.v1", history: "gl.history.v1", tip: "gl.tip.v1", theme: "gl.theme.v1" }
};
