/* data.js: zones, stations, packs, games, tournaments and the cafe menu. "image" is a Pexels photo number (see CREDITS.md). */
'use strict';
const ZONES = [
  { id: "pc", name: "PC Rig Zone", blurb: "Six high-refresh rigs in a row, tuned for shooters and MOBAs.", image: "9072394", capacity: 6, hourlyRate: 150, includes: ["Mechanical keyboard", "Headset", "240 Hz monitor"] },
  { id: "console", name: "Console Lounge", blurb: "Big screens, deep sofas and two controllers ready.", image: "7862414", capacity: 12, hourlyRate: 350, includes: ["Two controllers", "4K television", "Sofa for four"] },
  { id: "sim", name: "Racing Sim", blurb: "Force-feedback wheel, pedals and a bucket seat.", image: "5767684", capacity: 2, hourlyRate: 450, includes: ["Wheel and pedals", "Seat adjusted for you"] },
  { id: "vr", name: "VR Arena", blurb: "A padded floor with room to swing.", image: "7562001", capacity: 2, hourlyRate: 500, includes: ["Clean face cover", "Staff to help you start"] },
  { id: "squad", name: "Squad Room", blurb: "Five rigs behind one door. Shout all you like.", image: "9072214", capacity: 5, hourlyRate: 900, includes: ["Five rigs", "Private room", "Whiteboard"] },
  { id: "stream", name: "Stream Booth", blurb: "Microphone, camera and lights, ready to go live.", image: "9071751", capacity: 1, hourlyRate: 400, includes: ["Capture setup", "Microphone and camera", "Quiet booth"] }
];
const pc = (gpu, cpu, hz) => ({ gpu, cpu, monitor: "27 inch QHD", hz, peripherals: "Mechanical keyboard, light mouse, headset" }), tv = (n) => ({ gpu: "Console", cpu: "Current generation", monitor: "55 inch 4K TV", hz: 120, peripherals: n + " controllers" });
/* cycle = [minutes in use, minutes free, offset] drives the demo board. state and freeAt are used when CONFIG.board.demo is false. */
const STATIONS = [
  { id: "PC-01", zone: "pc", platform: "PC", name: "Rig One", specs: pc("RTX 4070", "Ryzen 7", 240), seats: 1, hourlyRate: 150, games: ["valorant", "cs2", "fortnite"], image: "30469967", state: "free", cycle: [120, 60, 10] },
  { id: "PC-02", zone: "pc", platform: "PC", name: "Rig Two", specs: pc("RTX 4070", "Ryzen 7", 240), seats: 1, hourlyRate: 150, games: ["valorant", "cs2", "dota2"], image: "30469971", state: "busy", freeAt: "19:30", cycle: [90, 90, 70] },
  { id: "PC-03", zone: "pc", platform: "PC", name: "Rig Three", specs: pc("RTX 4070", "Core i7", 240), seats: 1, hourlyRate: 150, games: ["dota2", "valorant", "rocket"], image: "9072379", state: "free", cycle: [60, 120, 130] },
  { id: "PC-04", zone: "pc", platform: "PC", name: "Rig Four", specs: pc("RTX 4060 Ti", "Core i5", 165), seats: 1, hourlyRate: 120, games: ["valorant", "gtav", "fortnite"], image: "7915216", state: "maintenance" },
  { id: "PC-05", zone: "pc", platform: "PC", name: "Rig Five", specs: pc("RTX 4060 Ti", "Core i5", 165), seats: 1, hourlyRate: 120, games: ["cs2", "gtav", "rocket"], image: "4317157", state: "busy", freeAt: "20:00", cycle: [150, 60, 40] },
  { id: "PC-06", zone: "pc", platform: "PC", name: "Rig Six", specs: pc("RTX 4080", "Ryzen 9", 240), seats: 1, hourlyRate: 200, games: ["cs2", "valorant", "gtav"], image: "9128851", state: "free", cycle: [100, 80, 160] },
  { id: "PS5-01", zone: "console", platform: "PS5", name: "Sofa One", specs: tv(2), seats: 4, hourlyRate: 350, games: ["eafc", "tekken", "mk1", "gtav"], image: "9069213", state: "free", cycle: [120, 60, 100] },
  { id: "PS5-02", zone: "console", platform: "PS5", name: "Sofa Two", specs: tv(2), seats: 4, hourlyRate: 350, games: ["eafc", "tekken", "gt7"], image: "9068941", state: "busy", freeAt: "21:00", cycle: [120, 90, 20] },
  { id: "XBX-01", zone: "console", platform: "Xbox", name: "Sofa Three", specs: tv(2), seats: 4, hourlyRate: 320, games: ["eafc", "mk1", "rocket", "forza"], image: "8762797", state: "free", cycle: [90, 90, 150] },
  { id: "SIM-01", zone: "sim", platform: "Sim", name: "Pole Position", specs: { gpu: "RTX 4070", cpu: "Ryzen 7", monitor: "49 inch curved", hz: 144, peripherals: "Force-feedback wheel, pedals, shifter" }, seats: 1, hourlyRate: 450, games: ["gt7", "forza"], image: "18966445", state: "free", cycle: [60, 60, 30] },
  { id: "SIM-02", zone: "sim", platform: "Sim", name: "Second Row", specs: { gpu: "RTX 4060 Ti", cpu: "Core i5", monitor: "34 inch curved", hz: 144, peripherals: "Force-feedback wheel, pedals" }, seats: 1, hourlyRate: 400, games: ["gt7", "forza"], image: "28993071", state: "busy", freeAt: "18:30", cycle: [60, 90, 90] },
  { id: "VR-01", zone: "vr", platform: "VR", name: "The Mat", specs: { gpu: "Headset", cpu: "Standalone", monitor: "Per-eye display", hz: 120, peripherals: "Two motion controllers" }, seats: 2, hourlyRate: 500, games: ["beat", "vrsports"], image: "4389742", state: "free", cycle: [60, 60, 0] },
  { id: "SQD-01", zone: "squad", platform: "PC", name: "Room Five", specs: pc("RTX 4070 × 5", "Ryzen 7 × 5", 240), seats: 5, hourlyRate: 900, games: ["valorant", "cs2", "dota2"], image: "9072212", state: "busy", freeAt: "22:00", cycle: [180, 60, 50] },
  { id: "STR-01", zone: "stream", platform: "PC", name: "On Air", specs: pc("RTX 4070", "Ryzen 9", 165), seats: 1, hourlyRate: 400, games: ["valorant", "fortnite", "gtav"], image: "3930070", state: "free", cycle: [120, 120, 90] }
];
const GAMES = [{ id: "valorant", name: "Valorant" }, { id: "cs2", name: "CS2" }, { id: "dota2", name: "Dota 2" }, { id: "eafc", name: "EA FC" }, { id: "tekken", name: "Tekken 8" }, { id: "mk1", name: "Mortal Kombat 1" }, { id: "gtav", name: "GTA V" }, { id: "fortnite", name: "Fortnite" }, { id: "rocket", name: "Rocket League" }, { id: "gt7", name: "Gran Turismo" }, { id: "forza", name: "Forza" }, { id: "beat", name: "Beat Saber" }, { id: "vrsports", name: "VR sports" }];
/* The cheapest matching pack is used. Packs and the student discount never add up. */
const PACKS = [
  { id: "hourly", label: "By the hour", hours: 1, percent: 0, note: "Any station, any time" }, { id: "three", label: "3-hour pack", hours: 3, percent: 10, note: "Book 3 or 4 hours together" }, { id: "five", label: "5-hour pack", hours: 5, percent: 15, note: "Book 5 or 6 hours together" },
  { id: "night", label: "Night pass", hours: 4, percent: 25, from: "22:00", note: "Start at 22:00 and stay until closing" }
];
/* Hours that cannot be booked online. day: 0 = Sunday. */
const BLOCKS = [{ zone: "pc", day: 5, from: "18:00", to: "22:00", why: "Friday tournament" }, { zone: "squad", day: 5, from: "18:00", to: "22:00", why: "Friday tournament" }];
/* Sample dates move with the calendar: friday(1) is the next Friday that has not started, friday(-1) is last Friday. Replace with real dates like "2027-01-15". */
const friday = (n) => { const d = new Date(), k = (5 - d.getDay() + 7) % 7 || 7; return UIdate(new Date(d.getFullYear(), d.getMonth(), d.getDate() + k + (n > 0 ? n - 1 : n) * 7)); };
function UIdate(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
const PCSCHED = [{ time: "17:15", what: "Check-in and warm-up" }, { time: "18:00", what: "Quarter-finals" }, { time: "19:45", what: "Semi-finals" }, { time: "21:00", what: "Final" }];
const RULES = ["Be checked in 15 minutes before the start.", "Bring your own mouse if you like. We check it first.", "No cheats, scripts or account sharing. One strike and you are out.", "The match referee has the last word."];
const TOURNAMENTS = [
  { id: "friday-valorant", title: "Friday Five", game: "valorant", format: "5v5, single elimination, best of 1", team: 5, date: friday(1), startTime: "18:00", prizePool: 15000, entryFee: 1500, slots: 8, slotsFilled: 6, image: "19012046", rules: RULES, schedule: PCSCHED },
  { id: "fc-knockout", title: "Sofa Cup", game: "eafc", format: "1v1, knockout, 6-minute halves", team: 1, date: friday(2), startTime: "17:00", prizePool: 8000, entryFee: 300, slots: 32, slotsFilled: 19, image: "9069297", rules: RULES, schedule: [{ time: "16:30", what: "Check-in" }, { time: "17:00", what: "Round of 32" }, { time: "19:00", what: "Quarter-finals" }, { time: "20:30", what: "Final" }] },
  { id: "cs2-night", title: "Dust Till Late", game: "cs2", format: "5v5, double elimination, best of 1", team: 5, date: friday(3), startTime: "18:00", prizePool: 20000, entryFee: 2000, slots: 8, slotsFilled: 3, image: "9072205", rules: RULES, schedule: PCSCHED },
  { id: "tekken-iron", title: "Iron Sofa", game: "tekken", format: "1v1, double elimination, best of 3", team: 1, date: friday(4), startTime: "18:00", prizePool: 6000, entryFee: 250, slots: 24, slotsFilled: 8, image: "9069290", rules: RULES, schedule: [{ time: "17:30", what: "Check-in" }, { time: "18:00", what: "Pools" }, { time: "20:00", what: "Top 8" }] },
  { id: "past-dota", title: "Ancient Night", game: "dota2", format: "5v5, single elimination", team: 5, date: friday(-1), startTime: "18:00", prizePool: 12000, entryFee: 1200, slots: 8, slotsFilled: 8, image: "9072293", rules: RULES, schedule: PCSCHED, results: [["1st", "Mirpur Mid"], ["2nd", "Late Game Lads"], ["3rd", "Ward Bosses"]] },
  { id: "past-rocket", title: "Boost Night", game: "rocket", format: "3v3, single elimination", team: 3, date: friday(-3), startTime: "17:00", prizePool: 6000, entryFee: 600, slots: 8, slotsFilled: 8, image: "9071748", rules: RULES, schedule: PCSCHED, results: [["1st", "Aerial Uncles"], ["2nd", "Kickoff Crew"], ["3rd", "Pad Hunters"]] }
];
const SPLIT = [["1st", 60], ["2nd", 30], ["3rd", 10]];
const MENU = [
  { id: "smash-burger", name: "Double smash burger", category: "Meals", price: 320, image: "photo-1568901346375-23c9450c58cd", veg: false, spicy: false }, { id: "wings", name: "Naga wings, 6", category: "Bites", price: 280, image: "6941026", veg: false, spicy: true },
  { id: "crispy", name: "Crispy fried chicken, 4", category: "Meals", price: 340, image: "32067295", veg: false, spicy: false }, { id: "bbq-fries", name: "Barbecue loaded fries", category: "Bites", price: 220, image: "17035139", veg: false, spicy: false },
  { id: "cheese-fries", name: "Cheese pile fries", category: "Bites", price: 240, image: "37121073", veg: true, spicy: true }, { id: "plain-fries", name: "Salted fries", category: "Bites", price: 120, image: "4109234", veg: true, spicy: false },
  { id: "ramen", name: "Egg ramen bowl", category: "Meals", price: 290, image: "31393444", veg: false, spicy: true }, { id: "club", name: "Club sandwich", category: "Meals", price: 230, image: "40441629", veg: false, spicy: false },
  { id: "iced-coffee", name: "Iced coffee", category: "Coffee", price: 180, image: "10540639", veg: true, spicy: false }, { id: "cortado", name: "Iced cortado", category: "Coffee", price: 200, image: "14802987", veg: true, spicy: false },
  { id: "mint-lemon", name: "Mint lemonade", category: "Drinks", price: 130, image: "35619042", veg: true, spicy: false }, { id: "lime-soda", name: "Lime soda", category: "Drinks", price: 110, image: "38441766", veg: true, spicy: false },
  { id: "energy", name: "Energy drink, 250 ml", category: "Energy", price: 150, image: "/assets/img/can.svg", veg: true, spicy: false }, { id: "choc-cake", name: "Chocolate cake slice", category: "Desserts", price: 190, image: "photo-1578985545062-69928b1d9587", veg: true, spicy: false }
];
