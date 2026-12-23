/* food.js: cafe menu with categories and search. */
'use strict';
(function () {
  const { $, $$, esc } = UI, cats = [...new Set(MENU.map((m) => m.category))]; let cat = cats.includes(UI.param('cat')) ? UI.param('cat') : '', q = '', veg = false;
  $('#food-cats').innerHTML = '<button type="button" class="chip" data-cat="">Everything</button>' + cats.map((c) => '<button type="button" class="chip" data-cat="' + c + '">' + esc(c) + '</button>').join('');
  function render() { const l = MENU.filter((m) => (!cat || m.category === cat) && (!veg || m.veg) && (!q || m.name.toLowerCase().includes(q))); $('#menu-grid').innerHTML = l.map(Lounge.dish).join(''); $('#menu-none').hidden = !!l.length; $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === cat))); UI.icons(); }
  $('#food-q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); render(); }); $('#food-veg').addEventListener('change', (e) => { veg = e.target.checked; render(); });
  document.addEventListener('click', (e) => { const c = e.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; render(); } if (e.target.closest('[data-reset]')) { cat = q = ''; veg = false; $('#food-q').value = ''; $('#food-veg').checked = false; render(); } }); render();
})();
