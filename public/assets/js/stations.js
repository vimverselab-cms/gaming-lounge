/* stations.js: the station list with filters, used on the landing page and stations.html. */
'use strict';
(function () {
  const { $, $$, esc } = UI, f = { q: UI.param('q'), zone: UI.param('zone'), state: UI.param('state'), platform: UI.param('platform'), game: UI.param('game'), sort: UI.param('sort') || 'free' }, limit = document.body.dataset.page === 'home' ? 6 : 99; let shown = limit;
  if (!ZONES.some((z) => z.id === f.zone)) f.zone = ''; const opt = (l) => l.map((x) => '<option value="' + x[0] + '">' + esc(x[1]) + '</option>').join('');
  $('#s-platform').insertAdjacentHTML('beforeend', opt([...new Set(STATIONS.map((s) => s.platform))].map((p) => [p, p === 'Sim' ? 'Racing sim' : p]))); $('#s-game').insertAdjacentHTML('beforeend', opt(GAMES.map((g) => [g.id, g.name])));
  $('#zone-tabs').innerHTML = '<button type="button" class="chip" data-zone="">All zones</button>' + ZONES.map((z) => '<button type="button" class="chip" data-zone="' + z.id + '">' + esc(z.name) + '</button>').join('');
  $('#state-tabs').innerHTML = [['', 'Any state'], ['free', 'Free now'], ['busy', 'Busy'], ['maintenance', 'In repair']].map((x) => '<button type="button" class="chip" data-st="' + x[0] + '">' + x[1] + '</button>').join('');
  ['platform', 'game', 'sort'].forEach((k) => { const s = $('#s-' + k); if (Array.from(s.options).some((o) => o.value === f[k])) s.value = f[k]; else f[k] = s.value; }); $('#s-q').value = f.q;
  const rank = { free: 0, soon: 1, busy: 2, maintenance: 3 }, key = (s) => Board.state(s.id).key;
  function render(sync) {
    const q = f.q.toLowerCase(), list = STATIONS.filter((s) => (!f.zone || s.zone === f.zone) && (!f.platform || s.platform === f.platform) && (!f.game || s.games.includes(f.game)) && (!f.state || key(s) === f.state || (f.state === 'busy' && key(s) === 'soon')) && (!q || (s.id + ' ' + s.name + ' ' + s.games.map(Lounge.game).join(' ') + ' ' + s.specs.gpu).toLowerCase().includes(q)));
    list.sort({ free: (a, b) => rank[key(a)] - rank[key(b)], low: (a, b) => a.hourlyRate - b.hourlyRate, high: (a, b) => b.hourlyRate - a.hourlyRate, seats: (a, b) => b.seats - a.seats }[f.sort]);
    $('#sts').innerHTML = list.slice(0, shown).map(Board.card).join(''); $('#st-count').textContent = list.length + (list.length === 1 ? ' station' : ' stations'); $('#st-none').hidden = !!list.length; $('#st-busy').hidden = !(f.state === 'free' && !list.length); $('#more').hidden = list.length <= shown;
    $$('[data-zone]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zone === f.zone))); $$('[data-st]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.st === f.state)));
    if (sync) { const p = new URLSearchParams(); Object.entries(f).forEach(([k, v]) => v && !(k === 'sort' && v === 'free') && p.set(k, v)); history.replaceState(null, '', location.pathname + (p.size ? '?' + p : '') + location.hash); } UI.icons();
  }
  $('#s-q').addEventListener('input', (e) => { f.q = e.target.value.trim(); render(true); }); ['platform', 'game', 'sort'].forEach((k) => $('#s-' + k).addEventListener('change', (e) => { f[k] = e.target.value; render(true); }));
  $('#more').addEventListener('click', () => { shown = 99; render(false); });
  document.addEventListener('click', (e) => { const z = e.target.closest('[data-zone]'), s = e.target.closest('[data-st]'), r = e.target.closest('[data-reset]'); if (z) f.zone = z.dataset.zone; if (s) f.state = s.dataset.st; if (r) { Object.assign(f, { q: '', zone: '', state: '', platform: '', game: '' }); ['q', 'platform', 'game'].forEach((k) => { $('#s-' + k).value = ''; }); } if (z || s || r) render(true); });
  render(false);
})();
