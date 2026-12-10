const db = {
  at0m: { r: '#1', p: '10 pts', g: 'Random', rt: '5', w: '100%', m: '1 (1 / 0)', h: 'at0m vs w1sp — 5 : 1 (GZH Starter League Season 1)' },
  loki4: { r: '#2', p: '0 pts', g: 'Random', rt: '0', w: '0%', m: '0', h: 'No matches played yet' },
  AHOTIK: { r: '#3', p: '0 pts', g: 'Random', rt: '0', w: '0%', m: '0', h: 'Upcoming: AHOTIK vs ALTf4 (GZH Starter League Season 1)' },
  w1sp: { r: '#4', p: '0 pts', g: 'Random', rt: '1', w: '0%', m: '1 (0 / 1)', h: 'w1sp vs at0m — 1 : 5 (GZH Starter League Season 1)' },
  ALTf4: { r: '#5', p: '0 pts', g: 'Random', rt: '0', w: '0%', m: '0', h: 'Upcoming: ALTf4 vs AHOTIK (GZH Starter League Season 1)' },
  milan83: { r: '#6', p: '0 pts', g: 'Random', rt: '0', w: '0%', m: '0', h: 'No matches played yet' }
};

function tab(id) {
  document.getElementById('hv').style.display = (id === 'hv') ? 'grid' : 'none';
  document.getElementById('rv').style.display = (id === 'rv') ? 'block' : 'none';
  document.getElementById('pv').style.display = (id === 'pv') ? 'block' : 'none';
  window.scrollTo(0, 0);
}

function op(n) {
  const d = db[n];
  if (!d) return;
  document.getElementById('pn').textContent = n;
  document.getElementById('pr').textContent = d.r;
  document.getElementById('pp').textContent = d.p;
  document.getElementById('pg').textContent = d.g;
  document.getElementById('prt').textContent = d.rt;
  document.getElementById('pw').textContent = d.w;
  document.getElementById('pm').textContent = d.m;
  document.getElementById('phist').textContent = d.h;
  tab('pv');
}

document.addEventListener('click', function(e) {
  const p = e.target.closest('[data-player]');
  if (p) op(p.getAttribute('data-player'));
  const t = e.target.closest('[data-tab]');
  if (t) tab(t.getAttribute('data-tab'));
});
