# AGENT PROMPT: Gaming Lounge & Esports Café (Station Booking, Tournaments, WhatsApp Handoff)

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside the project folder `gaming-lounge/`. Write every file **inside this same folder**. Do not create another project folder.

```
gaming-lounge/
├── AGENT_PROMPT.md     # this file (leave it)
├── README.md           # how to customise (brand, rates, stations, tournaments, WhatsApp)
├── index.html          # landing (hero, live station board, zones, rates, tournaments, food, footer)
├── stations.html       # station list + filter by zone/platform/game, live availability
├── station.html        # station details (reads ?id=...), specs, hourly packs, book CTA
├── book.html           # booking form: station/zone, date, duration, players, WhatsApp
├── tournaments.html    # tournament list + bracket preview + registration
├── tournament.html     # tournament details (reads ?id=...), rules, schedule, register
├── food.html           # café menu with quick add + WhatsApp order
├── policy.html         # privacy, terms, house rules, booking/cancellation policy (tabs)
└── assets/
    ├── CREDITS.md      # source + licence of every online image used
    ├── css/style.css   # design tokens (CSS variables), neon/HUD effects, animations
    ├── img/            # fallback SVGs, logo, favicon
    └── js/
        ├── config.js   # brand, WhatsApp number, rates, hours, storage keys (EDIT HERE ONLY)
        ├── data.js     # stations, zones, games, packs, tournaments, menu, reviews
        ├── store.js    # shared booking draft + food cart + toasts
        ├── board.js    # live station availability board (simulated, clearly labelled)
        ├── app.js      # landing UI (board, filters, 3D hero, counters)
        ├── stations.js # listing logic
        ├── station.js  # station detail logic
        ├── book.js     # booking form + reference ID + WhatsApp message
        ├── tournaments.js
        └── food.js     # menu + cart + WhatsApp order
```

## Goal
A loud-but-premium **gaming lounge / esports café site**: PS5 and Xbox series stations, high-refresh PC rigs, racing and VR simulators, private squad rooms, a café menu and weekly tournaments. A visitor sees which stations are free **right now**, picks a zone and a time block, books a slot with player count and add-ons, and sends the booking to the lounge on **WhatsApp** with a reference ID. Tournament pages let teams register with a roster. The lounge confirms everything manually on WhatsApp; payment happens at the counter. No backend, no payment gateway, no real-time multiplayer data.

## Quality bar: this is a premium, sellable theme
This site is sold as a **commercial website theme**, so it must look and feel like a top template on a premium marketplace, not a quick demo.
- **Own visual identity.** Follow the design direction below exactly. It must not look like a generic Tailwind starter (no default blue, no everything-centred layouts, no same-size card grids everywhere). Use asymmetric layouts, overlapping panels, bold type moments and generous whitespace.
- **Design tokens in one place.** Put colours, fonts, radius and shadows in `tailwind.config` (inline `<script>` before the Tailwind CDN config runs) **and** as CSS variables in `style.css`, so a buyer can rebrand the whole theme by changing a few values.
- **Typography.** Maximum two families plus one display/mono accent. Fluid sizes with `clamp()`. Tight letter-spacing on large headings, comfortable line-height on body text, max ~70 characters per line.
- **Spacing and depth.** 8px rhythm, consistent radius, layered shadows with a coloured glow used sparingly, hairline borders.
- **States.** Every interactive element has hover, `focus-visible`, active and disabled states. Design empty, error, loading and success states too.
- **Micro-interactions.** Station board pulses when a slot frees up, HUD-style frame corners, button press feedback, animated counters, card tilt with a subtle glare, image fade-in, animated toasts. Animate only `transform` and `opacity`, 150–600ms, custom easing, parallax through `requestAnimationFrame`.
- **Mobile first.** Full-screen mobile menu with staggered links, sticky bottom action bar ("Book a station") on detail pages, 44px minimum tap targets, no horizontal scroll at 360px.
- **Real content.** No lorem ipsum. Realistic Dhaka gaming-culture copy, game names (Valorant, CS2, Dota 2, FIFA/EA FC, Tekken 8, Mortal Kombat 1, GTA V, Fortnite, Rocket League, Gran Turismo), ৳/hour rates with Bangladeshi grouping.
- **Consistency.** Header, footer, drawer, WhatsApp bubble and toasts behave identically on every page.
- **SEO and sharing.** Unique `<title>` and meta description per page, Open Graph tags, favicon (SVG), JSON-LD (`EntertainmentBusiness` + `Event` for tournaments).
- **Accessibility.** WCAG AA contrast (neon on dark must still pass), semantic landmarks, `alt` text, `aria-label` on icon buttons, keyboard navigation, focus trap in drawers/modals, `Esc` closes overlays, respect `prefers-reduced-motion` (no strobing, ever; no flashing faster than 3Hz).
- **Performance.** No heavy libraries, no autoplay video with sound. Lazy-load images, set `width`/`height`, size CDN images through URL parameters.

## Dual theme: light and dark (required)
Every page ships with **both a light and a dark theme** of equal quality. Neither may look like an afterthought.
- This theme's **default is dark** (that is the palette in the design direction). The light theme is its daylight counterpart: a bright, clean arcade-hall look with the same accent hues, not a washed-out grey page.
- Tailwind `darkMode: 'class'` on `<html>`. All colours come from CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`, `--primary`, `--accent`, `--shadow` …) defined for `:root` and `.dark`, and mapped into `tailwind.config` colours, so components never hardcode a theme colour.
- **Theme toggle** in the navbar and mobile menu (sun/moon icon with a smooth rotate/morph animation). First visit follows `prefers-color-scheme` but this theme may default to dark on the very first visit when there is no system preference signal; save the choice in `localStorage` (`gl.theme.v1`) and share it across pages.
- **No flash:** a tiny inline script in `<head>` (before CSS paints) applies the saved/system theme class. Theme changes cross-fade colours in ~250ms (respect reduced motion).
- Check both themes for: AA contrast on neon accents, glow vs shadow, station-board states (free / busy / soon-free / maintenance), glass panels, HUD corners, price chips, form fields, focus rings, charts, toasts, drawer, WhatsApp bubble, footer and the logo (provide light and dark variants).
- Set `<meta name="theme-color">` for both schemes and update it on toggle. Print styles (`@media print`) always use the light theme.

## Tech rules (strict)
- Pure HTML, CSS, vanilla JavaScript. No frameworks, no build tools, no three.js.
- Tailwind CSS via CDN: `https://cdn.tailwindcss.com` (configure theme tokens with `tailwind.config`).
- Lucide icons via CDN, pinned: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. Call `lucide.createIcons()` after every dynamic render.
- Google Fonts: **"Chakra Petch"** or **"Rajdhani"** for headings/UI accents, **"Inter"** for body, **"JetBrains Mono"** for timers, slot times and station IDs.
- Opens by double-clicking `index.html`, no server needed (no `fetch` of local JSON; data lives in JS files).
- Fully responsive (test at 360px, 768px, 1024px, 1440px).

## Proven patterns to reuse (reference theme)
A reviewed theme in this kit already solves the shop mechanics well: `shopkhana/` in this repo (branch `main`: https://github.com/SyedAmirAli/templates/tree/main/shopkhana) (read `js/store.js`, `js/checkout.js` and the scripts at the bottom of `index.html` and `product.html`). **Learn the patterns, do not copy its look, copy or brand.**
- **One shared store module** (an IIFE exposing a small API on `window`, e.g. `window.Store = { draft, saveDraft, cart, addFood, setQty, remove, clear, count, subtotal, toast, onChange }`) so the booking draft and the food cart stay in sync across pages.
- **Event delegation with data attributes** (`data-book`, `data-station`, `data-filter`, `data-add`, `data-inc`, `data-dec`, `data-open-drawer`) on `document`, so dynamically rendered cards work without re-binding.
- **Safe storage:** versioned keys (`gl.draft.v1`, `gl.cart.v1`, `gl.profile.v1`), every `localStorage` read/write wrapped in `try/catch`, parsed data validated, unknown IDs dropped.
- **Escape every string** inserted with `innerHTML` through an `esc()` helper (team names, player tags, notes).
- **Forms:** 16px input text on mobile, correct `type`, `inputmode` and `autocomplete`, phone validation for BD `01XXXXXXXXX`, inline errors in one error box that scrolls into view.
- **Overlays:** drawer/modal/menu share one scrim, lock body scroll only while any overlay is open, return focus to the trigger on close, `Esc` closes the top one.
- **Listing UX:** search with a removable query chip, live result count, filter reset, designed "nothing found" state, "Show more" pagination, sort select.
- **Detail UX:** tabs, sticky summary card, related items, breadcrumb.
- **Engagement:** marquee that pauses on hover, countdowns, testimonial slider, FAQ accordion, animated stat counters.

## Images and video assets (important)
- **Search the internet and use copyright-free assets loaded straight from their CDN.** Do not download them.
- Allowed sources: **Unsplash** (`images.unsplash.com`), **Pexels** (`images.pexels.com`, `videos.pexels.com`), **Pixabay** (`cdn.pixabay.com`), **Mixkit** (free video). Avatars: Unsplash portraits or `i.pravatar.cc`.
- **Every asset must match its context.** PC rig zone shows RGB gaming PCs and chairs, console zone shows a console setup on a big TV, racing sim shows a wheel rig, VR shows a headset in use, café shows food/drinks at a lounge table, tournaments show a crowd or a stage. No stock "hacker hoodie" clichés and no random filler. Keep one colour mood: dark room, warm-cool mixed lighting, screens glowing.
- Open every URL once to confirm it loads and shows the right subject. Add size parameters (`?w=1200&q=80&auto=format&fit=crop`).
- No assets from Google Images, brand websites, watermarked stock, or anything needing attribution you cannot give. **No real logos** (PlayStation, Xbox, NVIDIA, game publisher marks): use styled text chips and generic console/PC labels.
- Every `<img>` needs `alt` text, `loading="lazy"` (except the hero), and an `onerror` fallback to a local SVG in `assets/img/`. Videos must be `muted autoplay loop playsinline` with a `poster`, and must not flash.
- List every asset in `assets/CREDITS.md` (URL, source, what it shows, licence).

## Design direction: "Neon Arcade"
- Mood: after-hours arcade, competitive but clean. Energy from light and typography, not from clutter. Premium lounge, not a teenage bedroom.
- Palette (dark, default): base `#07090F`, surface `#0D1119`, surface-2 `#141A25`, text `#EDF1F7`, muted `#8B96A8`, border `#1E2733`, primary neon mint `#4BF2B8`, secondary electric violet `#8B5CF6`, warning amber `#FFB43B`, danger `#FF5C6C`. Glow is allowed only on accents, never behind body text.
- Palette (light): paper `#F2F4F8`, surface `#FFFFFF`, text `#0C1119`, muted `#5C6878`, border `#DFE5EE`; mint and violet darken to `#0E9C74` and `#6D3BE8` for contrast.
- Type: Chakra Petch (or Rajdhani) for headings and chips, Inter for body, JetBrains Mono for timers and station IDs.
- Shape: 12–16px radius with clipped HUD corners on feature cards (`clip-path` on one corner), 1px borders, glass panels on the hero only.
- **Hero signature:** a live "station board" as the hero's right-hand panel — a grid of small station tiles (PS5-01, PC-07, RIG-02) with states (free / in session with a mono countdown / soon free / maintenance), a soft mint glow on free tiles, and a ticker of "next free at 19:30". Left side: big condensed headline, price-per-hour chip, "Book a station" and "See tournaments" CTAs. Floating spec chips with slight parallax.
- **Station cards:** clipped corner, platform chip, specs in mono (GPU, monitor Hz, peripherals), hourly price, "free now / busy till 21:00" pill, "Book" button.
- **Tournament cards:** prize pool, game, format, date with countdown, entry fee, slots filled progress bar, "Register team".

## Landing page sections (index.html)
1. Sticky navbar: logo, links (Stations, Zones, Tournaments, Café, Rates, Rules, Contact), **theme toggle**, **"Check availability"** ghost button and a mint **"Book a station"** button.
2. **Hero** with the live station board + board legend + "board is a demo snapshot, updated every X min" note.
3. Ticker marquee: hourly rate from ৳X, student discount on weekdays before 4pm, 10 stations, 240Hz monitors, tournament every Friday.
4. **Zones:** PC Rig Zone, Console Lounge (PS5/Xbox), Racing Sim, VR Arena, Squad Room (5v5 private), Stream Booth — each with image, capacity, hourly rate, "what's inside".
5. **Stations grid:** 10+ stations with filters (zone, platform, game, players, price band), sort and search. Each card shows the current state from `board.js`.
6. **Rates & packs:** hourly, 3-hour pack, 5-hour pack, night pass (22:00–02:00), student rate, squad room flat rate; a small comparison table + "what's included" (headset, drink, locker).
7. **Tournaments:** next 3 events with countdown, prize pool, entry, slots filled, CTA to `tournaments.html`.
8. **Café teaser:** 4 popular items + "See menu" → `food.html`.
9. **How booking works:** 4 steps — Pick a station → Choose date & hours → Confirm on WhatsApp → Pay at the counter.
10. **Gallery** (arcade/room photos, lightbox), reviews from regulars, FAQ (age policy, outside food, controller bring-your-own, group booking, cancellations).
11. **Big footer**.

## Data (data.js)
```js
zones:       [{ id, name, blurb, image, capacity, hourlyRate, includes: [] }]
stations:    [{ id: "PS5-01", zone, platform: "PS5"|"Xbox"|"PC"|"Sim"|"VR", name, specs: { gpu, cpu, monitor, hz, peripherals },
                seats, hourlyRate, games: [], image, state: "free"|"busy"|"soon"|"maintenance", freeAt: "19:30" }]
packs:       [{ id, label, hours, price, note }]
games:       [{ id, name, platforms: [] }]
tournaments: [{ id, title, game, format, date, startTime, prizePool, entryFee, slots, slotsFilled, image,
                rules: [], schedule: [{ time, what }], venue }]
menu:        [{ id, name, category, price, image, veg, spicy }]
reviews:     [{ name, tag, text, rating, date }]
```
At least 14 stations, 6 zones, 5 packs, 12 games, 4 tournaments and 12 menu items. Station `state` values are **demo data** and must be labelled as such in the UI and README (the board is a front-end snapshot, not a live feed).

## Config (config.js): the owner edits only this
```js
const CONFIG = {
  brandName: "YOUR GAME LOUNGE",
  tagline: "Ten stations. One night. Bring the squad.",
  refPrefix: "GL",
  whatsappNumber: "8801XXXXXXXXX",    // international format, no + or spaces
  currency: "৳",
  venue: { address: "Level 3, Road 12, Dhanmondi, Dhaka", hours: "12:00–02:00 daily", phone: "01XXXXXXXXX", mapUrl: "#" },
  booking: { minHours: 1, maxHours: 6, openTime: "12:00", closeTime: "02:00", slotMinutes: 60,
             leadMinutes: 30, maxDaysAhead: 14, studentDiscountPercent: 20,
             studentWindow: { from: "12:00", to: "16:00", weekdays: [0,1,2,3,4] } },
  board: { refreshSeconds: 45, demo: true },
  storageKeys: { draft: "gl.draft.v1", cart: "gl.cart.v1", profile: "gl.profile.v1", theme: "gl.theme.v1" }
};
```
Never hardcode these values elsewhere. Read them everywhere through `CONFIG`. Always label the board as a demo snapshot when `CONFIG.board.demo` is true.

## Stations pages (stations.html, station.html?id=...)
- **Listing:** state filter chips (Free now, Busy, Maintenance), zone tabs, platform filter, search, sort (price, capacity, free first). Cards show live state, price/hour, seats and games. Designed empty and "all busy" states with a "join the waitlist on WhatsApp" CTA.
- **Detail:** big image, station ID in mono, specs table, supported games as chips, seats, hourly rate, packs, "what's included", house rules for that zone, "Book this station" → `book.html?station=<id>` and "Ask on WhatsApp". Related stations in the same zone. Designed "not found" state.

## Booking page (book.html)
- Step 1 — **Station or zone:** pre-selected from the query string, or pick by zone and let the lounge assign. Show availability for the chosen date.
- Step 2 — **When:** date (today … +`maxDaysAhead`), start time from the hourly grid, duration 1–6 hours, players count (1–`seats`), optional "need an extra controller" / "need a headset" chips.
- Step 3 — **Who:** name, phone (BD validation), optional team name, optional notes, "first time?" toggle, student-ID checkbox (only enabled inside the student window and on weekdays).
- Step 4 — **Review:** station, date, time range (computed), hours, players, rate breakdown, student discount, estimated total **"payable at the counter"**, a lobby/café add-on shortcut, and a required "booking is confirmed only after the lounge replies on WhatsApp" acknowledgement.
- **Time-grid rules:** no past starts for today, no starts after `closeTime` minus duration, handle the 02:00 closing time crossing midnight without breaking date math, mark already-elapsed/blocked slots disabled with a reason.
- Save the draft in `localStorage`; on return offer to resume it.

## Tournaments pages (tournaments.html, tournament.html?id=...)
- List: upcoming and past tabs, game filter, cards with prize pool, entry, slots progress, countdown, "Register" CTA.
- Detail: banner, format, prize split table (1st/2nd/3rd), schedule, rules accordion, venue + map link, roster requirement, and a **team registration form** (team name, captain name + phone, 5–6 player tags, Riot/Steam/PSN ID fields labelled as generic handles — do not imply an official integration), plus a WhatsApp message with the full roster.
- Past tournaments show results table and a photo strip.
- Never present slots, results or prize money as live or guaranteed; label sample data.

## Café (food.html)
- Category tabs (Bites, Meals, Drinks, Coffee, Energy, Desserts), search, quick add, veg/spicy tags, cart drawer with quantity steppers.
- Cart persists in `localStorage`; "Order with booking" pre-attaches the food list to the booking message, and "Order food only" opens its own WhatsApp message.
- Clearly state that food is served inside the lounge only (no delivery) unless `CONFIG` says otherwise.

## WhatsApp handoff and bubble
- Every booking, registration and food order opens `https://wa.me/<CONFIG.whatsappNumber>?text=<encodeURIComponent(message)>` in a new tab. Nothing is sent until the customer presses send in WhatsApp. The lounge confirms and manages everything **manually** on WhatsApp.
- Booking message shape (skip empty optional fields, keep under ~1,800 characters, include the reference ID):
  ```text
  🎮 STATION BOOKING — Ref: GL-261205-R8T3

  👤 Name: ... · 📞 ... · 🏷️ Team: ...
  🖥️ Station: PS5-01 (Console Lounge) · 🎯 Game: EA FC 26
  🗓️ Sat 6 Dec · 19:00–22:00 · 3 hours · 👥 2 players
  💰 3h × ৳450 · Student −20% · Total ৳1,080 (pay at counter)
  🎧 Extra controller +1 · First time: Yes
  🍟 Café: Chicken burger ×1, Iced coffee ×2
  ```
- Tournament message shape: tournament name, team, captain + phone, roster, entry fee, acknowledgement.
- Every submission gets a **reference ID** (prefix + date + 4 random characters, e.g. `GL-261205-R8T3`) shown on the success screen and at the top of the message. Save the last 20 submissions locally.
- Success screen: animated check, reference ID with copy, "Open WhatsApp again", "Add to calendar" (`.ics` download built in JS for bookings and tournaments — no library), "Book another".
- Next to the send button: one line saying the slot is held only after the lounge replies, plus links to the booking/cancellation tab of `policy.html`.
- **Floating WhatsApp bubble** on every page: fixed bottom-right, WhatsApp green, soft pulse ring, tooltip ("Squad of 5? Ask about the private room") on hover and once after 4s on first visit. It must never overlap back-to-top, toasts or the mobile sticky bar.

## Big footer
Rich, multi-column footer (a selling point of the theme):
- Brand column: logo, short about text, social icons (Facebook, Instagram, YouTube, TikTok, Discord, WhatsApp).
- Play column (stations, zones, rates, tournaments, café), Community column (leaderboard placeholder, Discord, weekly schedule, student offer), Help column (booking help, house rules, cancellation, lost & found, FAQ).
- Contact column: WhatsApp (click to chat), phone, email, address, hours, "Get directions".
- A mini "tonight at the lounge" strip and a WhatsApp CTA ("Ask if a station is free right now").
- Bottom bar: copyright with auto year, links to `policy.html` tabs, age-policy and payment chips as styled text (no real brand logos), back-to-top button.

## policy.html and README.md
- `policy.html` tabs: Privacy, Terms, House rules (age, behaviour, hardware care, no cheating software), Booking & cancellation (hold window, no-show, late arrival), Food & allergies, Refunds.
- `README.md`: theme overview, file map, how to change brand/colours/fonts, how to edit stations/zones/rates/packs, how to edit tournaments, how the demo board works and how to turn it off, how WhatsApp ordering works, image sources and a short "sell this theme" checklist.

## Quality checklist (verify every item before finishing)
- [ ] All files inside `gaming-lounge/`; works by opening `index.html`; no console errors.
- [ ] Time-grid logic is correct across midnight closing, past dates, past slots, disabled slots and duration limits.
- [ ] Student discount applies only inside the configured window and never double-applies.
- [ ] Station state board is labelled as a demo snapshot and its states stay consistent between listing, detail and board.
- [ ] Booking, tournament and food messages match their shapes, include reference IDs and stay under the size limit.
- [ ] `.ics` download works for a booking and a tournament.
- [ ] No flashing/strobing animation anywhere; reduced motion disables parallax, marquee motion and glows.
- [ ] Both themes polished; toggle saved across pages; no flash; AA contrast on every neon element.
- [ ] Images match context, load, have fallbacks and complete credits; no real brand or game-publisher logos.
- [ ] Meta, Open Graph, JSON-LD, favicon, README and policy complete.
- [ ] Layout checked at 360px, 768px, 1024px, 1440px; no horizontal scroll; keyboard and print styles respected.

## Output
Build in this order: `index.html` → `stations.html` → `station.html` → `book.html` → `tournaments.html` → `tournament.html` → `food.html` → `policy.html` → `README.md`. Write files in full (no TODO placeholders). Finish with a short guide to editing stations, rates, packs, tournaments, the demo board and WhatsApp.
