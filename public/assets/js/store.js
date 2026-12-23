/* store.js: opening hours, prices, booking draft, food cart and the shared cart drawer. */
'use strict';
/* ---------- time and price rules: pure functions, Dhaka time ----------
   Times are minutes after midnight of the opening day, so 01:00 after midnight is 1500 and the night never breaks the maths. */
window.Rules = (function () {
  const B = CONFIG.booking, mins = (t) => { const p = t.split(':'); return p[0] * 60 + +p[1]; };
  const open = mins(B.openTime), close = mins(B.closeTime) <= open ? mins(B.closeTime) + 1440 : mins(B.closeTime);
  const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  const clock = (m) => UI.pad(Math.floor(m / 60) % 24) + ':' + UI.pad(m % 60);
  /* Until closing time after midnight, the lounge is still on yesterday's date. */
  function today(at) { const t = at || now(), m = t.getHours() * 60 + t.getMinutes(); return UI.iso(m < close - 1440 ? UI.addDays(t, -1) : t); }
  function elapsed(iso, at) { const t = at || now(), d = UI.fromIso(iso); return Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - d) / 864e5) * 1440 + t.getHours() * 60 + t.getMinutes(); }
  const block = (zone, iso, a, b) => BLOCKS.find((x) => x.zone === zone && x.day === UI.fromIso(iso).getDay() && a < mins(x.to) + (mins(x.to) <= mins(x.from) ? 1440 : 0) && b > mins(x.from));
  function starts(o, at) {
    const out = [], gone = elapsed(o.date, at), len = o.hours * 60;
    for (let m = open; m < close; m += B.slotMinutes) {
      let why = ''; const b = block(o.zone, o.date, m, m + len), s = o.station && window.Board && o.date === today(at) ? Board.state(o.station) : null;
      if (m < gone) why = 'Passed'; else if (m < gone + B.leadMinutes) why = 'Too soon'; else if (m + len > close) why = 'Past closing'; else if (b) why = b.why; else if (s && s.key === 'maintenance') why = 'In repair'; else if (s && s.until && m < elapsed(o.date, s.until)) why = 'In use';
      out.push({ m, label: clock(m), next: m >= 1440, ok: !why, why });
    }
    return out;
  }
  const W = B.studentWindow;
  const studentHours = (iso, start, hours) => { if (!iso || start == null || !W.weekdays.includes(UI.fromIso(iso).getDay())) return 0; let n = 0; for (let h = 0; h < hours; h++) if (start + h * 60 >= mins(W.from) && start + (h + 1) * 60 <= mins(W.to)) n++; return n; };
  /* One discount only: the best of the packs and the student rate. */
  function quote(rate, o) {
    const base = rate * o.hours, list = [];
    PACKS.forEach((p) => { if (!p.percent) return; if (p.from ? o.start === mins(p.from) && o.start + o.hours * 60 === close : o.hours >= p.hours) list.push({ label: p.label + ' −' + p.percent + '%', off: Math.round(base * p.percent / 100) }); });
    const sh = o.student ? studentHours(o.date, o.start, o.hours) : 0; if (sh) list.push({ label: 'Student −' + B.studentDiscountPercent + '%' + (sh < o.hours ? ' on ' + sh + ' h' : ''), off: Math.round(rate * sh * B.studentDiscountPercent / 100) });
    const best = list.sort((a, b) => b.off - a.off)[0] || null, extras = (o.controller ? CONFIG.extras.controller : 0) + (o.headset ? CONFIG.extras.headset : 0);
    return { base, discount: best, extras, total: base - (best ? best.off : 0) + extras };
  }
  const real = (iso, m) => { const d = UI.fromIso(iso); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, m); };
  return { mins, open, close, now, clock, today, elapsed, starts, studentHours, quote, real, range: (s, h) => clock(s) + '–' + clock(s + h * 60) };
})();
window.Store = (function () {
  const K = CONFIG.storageKeys, subs = [], item = (id) => MENU.find((x) => x.id === id);
  const clean = (o) => { const r = {}; Object.entries(o && typeof o === 'object' && !Array.isArray(o) ? o : {}).forEach(([id, q]) => { q = Math.floor(Number(q)); if (item(id) && q > 0) r[id] = Math.min(q, 20); }); return r; };
  let cart = clean(UI.store.get(K.cart, {})); const tell = () => subs.forEach((f) => f()), save = () => { cart = clean(cart); UI.store.set(K.cart, cart); tell(); };
  addEventListener('storage', (e) => { if (e.key === K.cart) { cart = clean(UI.store.get(K.cart, {})); tell(); } });
  return {
    entries: () => Object.entries(cart).map(([id, qty]) => Object.assign({ qty, total: item(id).price * qty }, item(id))), addFood(id) { cart[id] = (cart[id] || 0) + 1; save(); }, setQty(id, q) { cart[id] = q; save(); }, remove(id) { delete cart[id]; save(); }, clear() { cart = {}; save(); },
    count: () => Object.values(cart).reduce((a, b) => a + b, 0), subtotal: () => Object.entries(cart).reduce((t, [id, q]) => t + item(id).price * q, 0),
    get draft() { return UI.store.get(K.draft, null); }, saveDraft(d) { if (d) UI.store.set(K.draft, d); else UI.store.del(K.draft); }, get profile() { return UI.store.get(K.profile, {}); }, saveProfile(p) { if (p) UI.store.set(K.profile, p); else UI.store.del(K.profile); },
    toast: UI.toast, onChange(f) { subs.push(f); f(); }
  };
})();
window.Lounge = (function () {
  const { $, $$, esc, money, icon } = UI;
  const zone = (id) => ZONES.find((z) => z.id === id), game = (id) => (GAMES.find((g) => g.id === id) || { name: id }).name;
  const dish = (d) => '<article class="dish">' + UI.img(d.image, d.name, 480, 360) + '<div class="in"><h3>' + esc(d.name) + '</h3><div class="chips" style="gap:6px">' + (d.veg ? '<span class="tag">' + icon('leaf') + 'Veg</span>' : '') + (d.spicy ? '<span class="tag">' + icon('flame') + 'Spicy</span>' : '') + '</div><div class="ft"><b>' + money(d.price) + '</b><button type="button" class="btn btn-ghost btn-sm" data-add="' + d.id + '" aria-label="Add ' + esc(d.name) + '">Add</button></div></div></article>';
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-food-only]'); if (!t) return; const q = (id) => (Store.entries().find((x) => x.id === id) || { qty: 0 }).qty; if (t.dataset.add) { Store.addFood(t.dataset.add); UI.toast('Added to your order'); } else if (t.dataset.inc) Store.setQty(t.dataset.inc, q(t.dataset.inc) + 1); else if (t.dataset.dec) Store.setQty(t.dataset.dec, q(t.dataset.dec) - 1); else foodOnly(); });
  function foodOnly() {
    const l = Store.entries(), id = UI.ref(), seat = $('#food-seat').value.trim(), name = $('#food-name').value.trim(), box = $('#food-errors');
    if (!UI.report(box, name.length < 2 ? [['food-name', 'Enter your name']] : seat ? [] : [['food-seat', 'Enter your station or table']])) return;
    const text = UI.fit((n) => UI.lines('🍟 CAFE ORDER — Ref: ' + id, '', UI.fields(['👤 Name', name], ['🖥️ Station or table', seat]), l.slice(0, n).map((x) => '• ' + x.name + ' × ' + x.qty + ' — ' + money(x.total)).join('\n'), n < l.length ? '+' + (l.length - n) + ' more items' : null, '💰 Total ' + money(Store.subtotal()) + ' (pay at counter)'), l.length);
    UI.send(text, { ref: id, kind: 'food' }); UI.toast('Press send in WhatsApp. Ref ' + id); Store.clear(); UI.close();
  }
  if ($('#drawer')) Store.onChange(() => {
    const a = document.activeElement, sel = a && (a.dataset.inc ? '[data-inc="' + a.dataset.inc + '"]' : a.dataset.dec ? '[data-dec="' + a.dataset.dec + '"]' : ''), l = Store.entries(), n = Store.count(); $$('[data-food-count]').forEach((b) => { b.textContent = n; b.hidden = !n; });
    $('#drawer-list').innerHTML = l.length ? '<ul class="lines">' + l.map((x) => '<li>' + UI.img(x.image, '', 140, 140) + '<div><strong>' + esc(x.name) + '</strong><div class="rt"><div class="stepper" role="group" aria-label="Quantity"><button type="button" data-dec="' + x.id + '" aria-label="One less">' + icon('minus') + '</button><output>' + x.qty + '</output><button type="button" data-inc="' + x.id + '" aria-label="One more">' + icon('plus') + '</button></div><strong>' + money(x.total) + '</strong></div></div></li>').join('') + '</ul>' : '<div class="empty">' + icon('utensils') + '<h3>No food yet</h3><p>Add something from the cafe. We bring it to your station.</p><a class="btn btn-primary" href="/food">See the menu</a></div>';
    $('#drawer-form').hidden = !l.length; $('#drawer-foot').hidden = !l.length; $('#drawer-total').textContent = money(Store.subtotal()); UI.icons(); if (sel) { const b = $('#drawer ' + sel); if (b) b.focus(); }
  });
  function countdown() { $$('[data-until]').forEach((el) => { const s = Math.floor((new Date(el.dataset.until) - Rules.now()) / 1000); el.textContent = s <= 0 ? 'Started' : (s >= 86400 ? Math.floor(s / 86400) + 'd ' : '') + UI.pad(Math.floor(s % 86400 / 3600)) + 'h ' + UI.pad(Math.floor(s % 3600 / 60)) + 'm'; }); }
  const until = (t) => t.date + 'T' + t.startTime + ':00', past = (t) => new Date(until(t)) < Rules.now();
  const tour = (t) => '<article class="tn">' + UI.img(t.image, 'Players at an event, illustrative photo', 760, 420) + '<div class="in"><h3><a href="/tournament?id=' + t.id + '">' + esc(t.title) + '</a></h3><p class="meta">' + esc(game(t.game)) + '. ' + esc(t.format) + '</p><p class="prize">' + money(t.prizePool) + '</p><p>' + UI.niceDate(t.date) + ', ' + t.startTime + (past(t) ? '' : ' · <span class="cd" data-until="' + until(t) + '"></span>') + '</p>' + (past(t) ? '<p><strong>Winner: ' + esc(t.results ? t.results[0][1] : 'To be announced') + '</strong></p>' : '<div><div class="prog"><i style="--p:' + t.slotsFilled / t.slots * 100 + '%"></i></div><p class="meta" style="margin-top:6px">' + t.slotsFilled + ' of ' + t.slots + ' places taken (sample). Entry ' + money(t.entryFee) + '</p></div>') + '<a class="btn ' + (past(t) ? 'btn-ghost' : 'btn-primary') + ' btn-sm" href="/tournament?id=' + t.id + (past(t) ? '' : '#register') + '">' + (past(t) ? 'See results' : t.team > 1 ? 'Register a team' : 'Register') + '</a></div></article>';
  setInterval(countdown, 30000); document.addEventListener('DOMContentLoaded', countdown);
  return { zone, game, dish, tour, past, until, countdown };
})();
