/* book.js: station booking, time grid, price and the WhatsApp message. */
'use strict';
(function () {
  const { $, $$, esc, money } = UI, B = CONFIG.booking, form = $('#book-form'), usable = STATIONS.filter((s) => s.state !== 'maintenance'); let done = false;
  const first = Rules.today(), last = UI.iso(UI.addDays(UI.fromIso(first), B.maxDaysAhead)), blank = { pick: '', date: first, start: null, hours: 2, players: 1 };
  const st = Object.assign({}, blank), valid = (p) => usable.some((s) => s.id === p) || ZONES.some((z) => 'zone:' + z.id === p);
  function take(d) { if (!d || typeof d !== 'object') return; if (valid(d.pick)) st.pick = d.pick; if (d.date >= first && d.date <= last) st.date = d.date; const h = Math.round(Number(d.hours)); if (h >= B.minHours && h <= B.maxHours) st.hours = h; if (Number.isInteger(d.start)) st.start = d.start; if (d.players > 0) st.players = Math.round(d.players); }
  const station = () => usable.find((s) => s.id === st.pick) || null, zone = () => { const s = station(); return Lounge.zone(s ? s.zone : st.pick.replace('zone:', '')); };
  const seats = () => { const s = station(), z = zone(); return s ? s.seats : z ? Math.max(...usable.filter((x) => x.zone === z.id).map((x) => x.seats)) : 1; }, rate = () => { const s = station(), z = zone(); return s ? s.hourlyRate : z ? Math.max(...usable.filter((x) => x.zone === z.id).map((x) => x.hourlyRate)) : 0; };
  $('#pick').insertAdjacentHTML('beforeend', '<optgroup label="Let us choose the station">' + ZONES.map((z) => '<option value="zone:' + z.id + '">Any in ' + esc(z.name) + '</option>').join('') + '</optgroup>' + ZONES.map((z) => '<optgroup label="' + esc(z.name) + '">' + usable.filter((s) => s.zone === z.id).map((s) => '<option value="' + s.id + '">' + s.id + ', ' + esc(s.name) + ', ' + money(s.hourlyRate) + ' an hour</option>').join('') + '</optgroup>').join(''));
  $('#date').min = first; $('#date').max = last; $('#extra-price').textContent = CONFIG.extras.controller ? money(CONFIG.extras.controller) : 'free';
  UI.fill(form, Store.profile); const draft = Store.draft, q = UI.param('station'), zq = UI.param('zone');
  if (valid(q)) st.pick = q; else if (valid('zone:' + zq)) st.pick = 'zone:' + zq; else if (draft && valid(draft.pick)) $('#resume').hidden = false;
  function render() {
    const z = zone(), max = seats(), had = document.activeElement && document.activeElement.dataset.time; st.players = UI.clamp(st.players, 1, max);
    $('#pick').value = st.pick; $('#date').value = st.date; $('#hours').textContent = st.hours + (st.hours === 1 ? ' hour' : ' hours'); $('#players').textContent = st.players;
    $('[data-hours="-1"]').disabled = st.hours <= B.minHours; $('[data-hours="1"]').disabled = st.hours >= B.maxHours; $('[data-players="-1"]').disabled = st.players <= 1; $('[data-players="1"]').disabled = st.players >= max; $('#seat-note').textContent = z ? 'This choice seats ' + max + '.' : '';
    const s = station(), games = s ? s.games : z ? [...new Set(usable.filter((x) => x.zone === z.id).flatMap((x) => x.games))] : [], g = $('#game').value; $('#game').innerHTML = '<option value="">Not decided</option>' + games.map((x) => '<option' + (Lounge.game(x) === g ? ' selected' : '') + '>' + esc(Lounge.game(x)) + '</option>').join('');
    const list = z ? Rules.starts({ zone: z.id, station: s && s.id, date: st.date, hours: st.hours }) : []; if (!list.some((x) => x.m === st.start && x.ok)) st.start = null;
    $('#times').innerHTML = z ? list.map((x) => '<button type="button" class="time" data-time="' + x.m + '" aria-pressed="' + (x.m === st.start) + '"' + (x.ok ? '' : ' disabled') + '><b>' + x.label + '</b><span>' + (x.ok ? (x.next ? 'next day' : 'open') : esc(x.why)) + '</span></button>').join('') : '<p class="muted" style="grid-column:1/-1">Choose a station or zone to see the times.</p>';
    $('#times-note').textContent = z && !list.some((x) => x.ok) ? 'Nothing fits on this day. Try fewer hours or another day.' : ''; if (had) { const b = $('[data-time="' + had + '"]'); if (b) b.focus(); }
    const sh = st.start === null ? 0 : Rules.studentHours(st.date, st.start, st.hours), box = $('#student'); box.disabled = !sh; if (!sh) box.checked = false; $('#student-note').textContent = sh ? sh + ' of your hours fall in the student window.' : 'Sunday to Thursday, ' + B.studentWindow.from + '–' + B.studentWindow.to + '.';
    summary();
  }
  const quote = () => Rules.quote(rate(), { hours: st.hours, start: st.start, date: st.date, student: $('#student').checked, controller: $('#controller').checked, headset: $('#headset').checked });
  function summary() {
    const s = station(), z = zone(), x = quote(), food = Store.subtotal(), total = x.total + food;
    $('#sum').innerHTML = [['Station', s ? s.id : z ? 'Any in ' + z.name : 'Not chosen'], ['Day', UI.niceDate(st.date)], ['Time', st.start === null ? 'Not chosen' : Rules.range(st.start, st.hours)], ['Players', st.players], ['Rate', z ? st.hours + ' h × ' + money(rate()) : '–'], x.discount ? [x.discount.label, '−' + money(x.discount.off)] : null, x.extras ? ['Extras', money(x.extras)] : null, food ? ['Cafe', money(food)] : null].filter(Boolean).map((r) => '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + '<div class="t"><dt>Total (est.)</dt><dd>' + money(z ? total : 0) + '</dd></div>';
    $$('[data-total]').forEach((t) => { t.textContent = z ? money(total) : 'Choose a station'; }); return { x, food, total };
  }
  const keep = () => { if (st.pick && !done) Store.saveDraft(Object.assign({}, st)); };
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-time],[data-hours],[data-players],#resume-yes,#resume-no'); if (!t || done) return; if (t.dataset.time) st.start = +t.dataset.time; else if (t.dataset.hours) st.hours = UI.clamp(st.hours + +t.dataset.hours, B.minHours, B.maxHours); else if (t.dataset.players) st.players += +t.dataset.players; else { if (t.id === 'resume-yes') take(draft); else Store.saveDraft(null); $('#resume').hidden = true; } render(); keep(); });
  form.addEventListener('change', (e) => { if (e.target.id === 'pick') st.pick = e.target.value; if (e.target.id === 'date') { const v = e.target.value; st.date = v && v >= first && v <= last ? v : first; if (v !== st.date) UI.toast('Choose a day in the next ' + B.maxDaysAhead + ' days', 'circle-alert'); } render(); keep(); });
  Store.onChange(() => { if (!done) summary(); }); render();
  form.addEventListener('submit', (e) => {
    e.preventDefault(); render(); const v = UI.values(form), err = [], s = station(), z = zone();
    if (!z) err.push(['pick', 'Choose a station or zone']); if (st.start === null) err.push([$('.time:not(:disabled)') ? ($('.time:not(:disabled)').id = 'first-time') : 'date', 'Choose a start time']); if (v.name.length < 2) err.push(['name', 'Enter your name']); if (!UI.phoneOk(v.phone)) err.push(['phone', 'Enter an 11 digit mobile number that starts with 01']); if (!v.ack) err.push(['ack', 'Confirm that the lounge has to reply first']);
    if (!UI.report($('#errors'), err)) return;
    const m = summary(), id = UI.ref(), F = UI.fields, food = Store.entries(), range = Rules.range(st.start, st.hours), what = s ? s.id + ' (' + z.name + ')' : 'Any in ' + z.name, start = Rules.real(st.date, st.start), end = Rules.real(st.date, st.start + st.hours * 60);
    const text = UI.fit((n) => UI.lines('🎮 STATION BOOKING — Ref: ' + id, '', F(['👤 Name', v.name], ['📞', UI.cleanPhone(v.phone)], ['🏷️ Team', v.team]), F(['🖥️ Station', what], ['🎯 Game', v.game]), '🗓️ ' + UI.niceDate(st.date) + ' · ' + range + (st.start >= 1440 ? ' (after midnight, ' + UI.niceDate(start) + ')' : '') + ' · ' + st.hours + (st.hours === 1 ? ' hour' : ' hours') + ' · 👥 ' + st.players + (st.players === 1 ? ' player' : ' players'), '💰 ' + st.hours + 'h × ' + money(rate()) + (m.x.discount ? ' · ' + m.x.discount.label : '') + ' · Total ' + money(m.total) + ' (pay at counter)', F(['🎧 Extra controller', v.controller ? '+1' : ''], ['Headset', v.headset ? 'Yes' : ''], ['First time', v.first ? 'Yes' : '']), food.length ? '🍟 Cafe: ' + food.slice(0, n).map((x) => x.name + ' ×' + x.qty).join(', ') + (n < food.length ? ', +' + (food.length - n) + ' more items' : '') : null, v.note ? '📝 Note: ' + v.note : null), food.length);
    if (v.save) Store.saveProfile({ name: v.name, phone: v.phone, team: v.team, save: true }); else Store.saveProfile(null);
    done = true; const link = UI.send(text, { ref: id, kind: 'station', station: st.pick });
    UI.success($('#book-view'), { title: 'Your booking is ready to send', text: 'Press send in WhatsApp. ' + what + ' on ' + UI.niceDate(st.date) + ', ' + range + ' is held only after the lounge replies.', ref: id, link: link, actions: '<button type="button" class="btn btn-ghost" id="ics">Add to calendar</button><a class="btn btn-ghost" href="/book">Book another</a>' });
    $('#ics').addEventListener('click', () => UI.ics({ id, start, end, title: CONFIG.brandName + ': ' + what, text: 'Reference ' + id + '. Held after the lounge confirms.', place: CONFIG.contact.address }));
    const bar = $('.action-bar'); if (bar) bar.remove(); Store.saveDraft(null); Store.clear();
  });
})();
