/* board.js: the station board. With CONFIG.board.demo it is a simulation worked out from the clock,
   so every page shows the same state. Turn demo off to show the state you type in data.js. */
'use strict';
window.Board = (function () {
  const { $, $$, esc, money } = UI, get = (id) => STATIONS.find((s) => s.id === id);
  function state(id, at) {
    const s = get(id), t = at || Rules.now(); if (!s) return { key: 'maintenance', text: 'Unknown' };
    if (s.state === 'maintenance') return { key: 'maintenance', text: 'In repair' };
    let until = null;
    if (CONFIG.board.demo) { const c = s.cycle, len = c[0] + c[1], start = new Date(t.getFullYear(), t.getMonth(), t.getDate()), day = Math.round(start / 864e5) * 1440, p = (day + t.getHours() * 60 + t.getMinutes() + c[2]) % len; if (p < c[0]) until = new Date(t.getTime() + (c[0] - p) * 6e4); }
    else if (s.state === 'busy' || s.state === 'soon') { until = new Date(t); const m = Rules.mins(s.freeAt || '00:00'); until.setHours(0, m, 0, 0); if (until < t) until = null; }
    if (!until) return { key: 'free', text: 'Free now' };
    const left = Math.max(1, Math.ceil((until - t) / 6e4)), at2 = UI.pad(until.getHours()) + ':' + UI.pad(until.getMinutes());
    return left <= 20 ? { key: 'soon', text: 'Free in ' + left + ' min', until, left } : { key: 'busy', text: 'Busy till ' + at2, until, left };
  }
  const pill = (id) => { const s = state(id); return '<span class="pill ' + s.key + '" data-state="' + id + '">' + s.text + '</span>'; };
  function card(s) {
    const sp = s.specs; return '<article class="stc"><div class="ph">' + UI.img(s.image, s.platform + ' station, illustrative photo', 640, 360) + pill(s.id) + '</div><div class="in"><div class="top"><h3><a href="/station?id=' + s.id + '">' + esc(s.name) + '</a></h3><span class="mono">' + s.id + '</span></div><p class="mono specs">' + esc(sp.gpu) + ' / ' + esc(sp.monitor) + ' / ' + sp.hz + ' Hz<br>' + s.seats + (s.seats === 1 ? ' player' : ' players') + ', ' + esc(Lounge.zone(s.zone).name) + '</p><div class="chips" style="gap:6px">' + s.games.slice(0, 3).map((g) => '<span class="tag">' + esc(Lounge.game(g)) + '</span>').join('') + '</div><div class="ft"><span><b>' + money(s.hourlyRate) + '</b> <span class="muted">an hour</span></span>' + (s.state === 'maintenance' ? '<a class="btn btn-ghost btn-sm" href="/station?id=' + s.id + '">Details</a>' : '<a class="btn btn-primary btn-sm" href="/book?station=' + s.id + '" aria-label="Book ' + esc(s.name) + '">Book</a>') + '</div></div></article>';
  }
  const note = () => (CONFIG.board.demo ? 'Demo snapshot, not a live feed. It redraws every ' + CONFIG.board.refreshSeconds + ' seconds.' : 'Updated by hand. Message us to be sure.');
  function draw() {
    const el = $('#board'); if (el) el.innerHTML = STATIONS.map((s) => { const x = state(s.id); return '<a class="tile ' + x.key + '" href="/station?id=' + s.id + '"><b>' + s.id + '</b><span>' + x.text.replace('Busy till ', 'Till ').replace('Free in ', 'In ') + '</span></a>'; }).join('');
    const nx = $('#board-next'); if (nx) { const all = STATIONS.map((s) => [s, state(s.id)]), free = all.filter((x) => x[1].key === 'free').length, soon = all.filter((x) => x[1].until).sort((a, b) => a[1].until - b[1].until)[0]; nx.textContent = free + ' free' + (soon ? ', next ' + soon[0].id + ' at ' + UI.pad(soon[1].until.getHours()) + ':' + UI.pad(soon[1].until.getMinutes()) : ''); }
    $$('[data-state]').forEach((p) => { const x = state(p.dataset.state); p.className = 'pill ' + x.key; p.textContent = x.text; }); $$('[data-board-note]').forEach((n) => { n.textContent = note(); });
  }
  document.addEventListener('DOMContentLoaded', () => { draw(); setInterval(draw, CONFIG.board.refreshSeconds * 1000); });
  return { get, state, pill, card, draw };
})();
