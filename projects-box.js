(() => {
  const grid = document.querySelector('#projects .projects-grid');
  if (!grid) return;
  const colors = ['#b266ff', '#4da3ff', '#ff4f8b', '#ffb02e', '#2ee6a6', '#ff6b4a'];
  const icons = [
    'M2 9l10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6',
    'M5 3h14v12H5zM9 15l-1 6 4-2 4 2-1-6M8 8h8',
    'M3 16v-4l3-6h12l3 6v4zM6 16v3M18 16v3M3 12h18',
    'M4 4h7v16H4zM13 4h7v16h-7zM6 8h3M15 8h3'
  ];
  const links = [...grid.children];
  const box = document.createElement('div');
  box.id = 'pbox';
  box.innerHTML = '<div class="hit"><div class="rig"></div></div>';
  const hit = box.firstChild, rig = hit.firstChild;
  const face = (w, h, t, cls = '') => {
    const d = document.createElement('div');
    d.className = 'f ' + cls;
    d.style.cssText = `width:${w}px;height:${h}px;` + (t ? `transform:${t}` : '');
    rig.append(d);
  };
  face(420, 90, 'translate3d(-210px,0,120px)');
  face(420, 90, 'translate3d(-210px,0,-120px)');
  face(240, 90, 'translate3d(90px,0,0) rotateY(90deg)');
  face(240, 90, 'translate3d(-330px,0,0) rotateY(90deg)');
  face(420, 240, 'translate3d(-210px,-30px,0) rotateX(90deg)');
  face(420, 240, '', 'lid');

  const view = document.createElement('div');
  view.id = 'pview';
  view.setAttribute('role', 'dialog');
  const close = () => view.classList.remove('show');
  const open = (i, card) => {
    const a = links[i], r = card.getBoundingClientRect();
    view.style.setProperty('--k', colors[i % 6]);
    view.style.setProperty('--from', `${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 10px`);
    const part = s => a.querySelector(s).outerHTML;
    view.innerHTML = '<button type="button">← Back</button><div class="in">' +
      part('.project-title') + part('.project-description') + part('.project-highlights') +
      part('.tech-badges') + `<a href="${a.href}" target="_blank" rel="noopener">View on GitHub</a></div>`;
    view.querySelector('button').onclick = close;
    void view.offsetWidth;
    view.classList.add('show');
  };

  const step = 360 / Math.max(links.length, 1);
  const cards = links.map((a, i) => {
    const c = document.createElement('div');
    c.className = 'c';
    c.tabIndex = 0;
    c.style.setProperty('--x', `${-180 + step * (i + .5)}px`);
    c.style.setProperty('--k', colors[i % 6]);
    c.innerHTML = `${a.querySelector('.project-title').innerHTML}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${icons[i % 4]}"/></svg>`;
    c.onfocus = () => { hit.classList.add('open'); pick(c); };
    c.onkeydown = e => { if (e.key === 'Enter') open(i, c); };
    c.onclick = e => {
      e.stopPropagation();
      if (!hit.classList.contains('open')) return hit.classList.add('open');
      pick(c);
      open(i, c);
    };
    rig.append(c);
    return c;
  });
  const pick = c => cards.forEach(x => x.classList.toggle('on', x === c));
  const shut = () => { hit.classList.remove('open'); pick(null); };
  hit.onpointerenter = e => { if (e.pointerType === 'mouse') hit.classList.add('open'); };
  hit.onpointerleave = e => { if (e.pointerType === 'mouse') shut(); };
  hit.onpointerover = e => { const c = e.target.closest('.c'); if (c) pick(c); };
  hit.onclick = () => hit.classList.add('open');
  document.addEventListener('click', e => { if (!box.contains(e.target) && !view.contains(e.target)) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  grid.after(box);
  grid.style.display = 'none';
  document.body.append(view);
  const fit = () => {
    // shrink the box so that title + box fit in one screen
    const s = Math.max(.45, Math.min(.85, box.clientWidth / 600, (innerHeight - 190) / 460));
    hit.style.zoom = s;
    box.style.height = `${460 * s}px`;
  };
  addEventListener('resize', fit);
  fit();
})();
