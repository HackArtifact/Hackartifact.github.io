document.getElementById('year').textContent = new Date().getFullYear();

const projects = [
  {
    name: 'LinkOne Cloud',
    image: 'assets/projects/linkone/01-dashboard.png',
    description: 'Multi-tenant SaaS platform built at Greenscape Systems that brings projects, support, resource management and price lists into one place. I work across the React + TypeScript frontend and the Node.js/Express API on PostgreSQL, with Playwright end-to-end tests.',
    langs: ['React', 'TypeScript', 'Node.js', 'SQL'],
    private: true,
  },
  {
    name: 'Full Circle — 360° Photo Booth',
    image: 'assets/projects/fullcircle/01-landing.png',
    description: 'A bright marketing site and working booking system for a 360° photo-booth business. Landing page with services, gallery and reviews, a live-availability calendar where visitors request dates, and a hidden owner dashboard to confirm or decline bookings. Built with Next.js (App Router) + TypeScript. (In progress)',
    langs: ['Next.js', 'React', 'TypeScript'],
    gallery: [
      'assets/projects/fullcircle/01-landing.png',
      'assets/projects/fullcircle/02-about.png',
      'assets/projects/fullcircle/03-services.png',
      'assets/projects/fullcircle/04-howitworks.png',
      'assets/projects/fullcircle/05-book.png',
    ],
  },
  {
    name: 'Life Dashboard',
    image: 'assets/projects/lifedashboard/01-today.png',
    description: 'A personal and household dashboard for planning daily life — money, freelance work, calendar, trips and tasks. A "Today at a glance" home screen, accounts, bills, budgets and cash-flow forecast, time tracking and invoicing with a tax set-aside estimate, and a shared calendar. Next.js (App Router) + TypeScript on Supabase with row-level security. (In progress)',
    langs: ['Next.js', 'React', 'TypeScript', 'SQL'],
    gallery: [
      'assets/projects/lifedashboard/01-today.png',
      'assets/projects/lifedashboard/02-money.png',
      'assets/projects/lifedashboard/03-freelance.png',
      'assets/projects/lifedashboard/04-calendar.png',
      'assets/projects/lifedashboard/05-travel.png',
    ],
  },
  {
    name: 'SWEY Online Shopping',
    image: 'assets/projects/swey.svg',
    description: 'E-commerce platform connecting users with products from small and independent businesses, with discovery centred on user relevance. Built end to end — catalog management, user features and architecture. Launching 2026.',
    langs: ['C#', '.NET', 'JavaScript', 'SQL'],
    link: '#',
  },
  {
    name: 'iCompare',
    image: 'assets/projects/icompare.svg',
    description: 'Web-based business application built at Signature Business Solutions. Backend functionality and front-end pages contributing to performance, usability and ongoing product enhancements.',
    langs: ['C#', '.NET', 'TypeScript', 'HTML/CSS', 'SQL', 'Azure', 'JavaScript'],
    link: '#',
  },
  {
    name: 'France & Italy 2026 — Travel Itinerary',
    image: 'assets/projects/itinerary.png',
    description: 'An interactive travel itinerary web app. Pick a leg (France or Italy) to explore flights, transfers, stays and a day-by-day plan, complete with live countdown timers to departure. Self-contained — no build step or dependencies.',
    langs: ['JavaScript', 'HTML/CSS'],
    link: 'https://hackartifact.github.io/itinerary.github.io',
  },
  {
    name: 'Aperture POS',
    image: 'assets/projects/pos.png',
    description: 'A frontend-only Point of Sale system. PIN login with role-based access (admin / manager / cashier), a register with product grid, live search, barcode scanning, cart and printable receipts — plus sales reporting, stock control and user management. All data persists in the browser via localStorage.',
    langs: ['JavaScript', 'HTML/CSS'],
    link: 'https://hackartifact.github.io/pos.github.io',
  },
  {
    name: 'Portfolio Website',
    image: 'assets/projects/portfolio.svg',
    description: 'This very portfolio — a responsive, animated personal site with an interactive world map and a filterable project showcase.',
    langs: ['JavaScript', 'HTML/CSS'],
    link: '#',
  },
];

/* ---------- Floating hero ---------- */
const floatPositions = [
  { top: '2%',  left: '34%', w: 230, rot: -5, dur: 7,   delay: 0   },
  { top: '6%',  left: '64%', w: 190, rot: 6,  dur: 8.5, delay: 0.6 },
  { top: '40%', left: '6%',  w: 210, rot: 4,  dur: 7.8, delay: 1.1 },
  { top: '48%', left: '50%', w: 240, rot: -4, dur: 9,   delay: 0.3 },
  { top: '70%', left: '24%', w: 180, rot: 7,  dur: 8,   delay: 1.5 },
  { top: '30%', left: '78%', w: 170, rot: -7, dur: 7.4, delay: 0.9 },
];
const floatiesEl = document.getElementById('floaties');
projects.slice(0, floatPositions.length).forEach((p, i) => {
  const pos = floatPositions[i];
  const div = document.createElement('div');
  div.className = 'floic';
  div.style.cssText = `top:${pos.top};left:${pos.left};width:${pos.w}px;--rot:${pos.rot}deg;--dur:${pos.dur}s;--delay:${pos.delay}s;`;
  div.innerHTML = `<img src="${p.image}" alt="${p.name}" loading="lazy" />`;
  floatiesEl.appendChild(div);
});

/* ---------- Project grid ---------- */
const grid = document.getElementById('projectGrid');
projects.forEach((p, i) => {
  const card = document.createElement('article');
  card.className = 'project-card';
  card.dataset.langs = p.langs.join('|');

  let action = '';
  if (p.gallery && p.gallery.length) {
    action = `<button class="project-gallery-btn" type="button">View gallery</button>`;
  } else if (p.link) {
    action = `<a class="project-link" href="${p.link}" target="_blank" rel="noopener">View project</a>`;
  }
  let privateTag = '';
  if (p.gallery && p.gallery.length) {
    privateTag = `<span class="project-private" title="Private project — view screenshots">🔒 Private</span>`;
  } else if (p.private) {
    privateTag = `<span class="project-private" title="Private project">🔒 Private</span>`;
  }

  card.innerHTML = `
    <div class="project-shot">
      <img src="${p.image}" alt="${p.name} screenshot" loading="lazy" />
      ${privateTag}
    </div>
    <div class="project-body">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="project-langs">${p.langs.map((l) => `<span class="lang">${l}</span>`).join('')}</div>
      ${action}
    </div>`;
  grid.appendChild(card);

  // Wire up the gallery popup for private projects
  if (p.gallery && p.gallery.length) {
    const open = () => openLightbox(p);
    card.querySelector('.project-gallery-btn').addEventListener('click', open);
    const shot = card.querySelector('.project-shot');
    shot.style.cursor = 'zoom-in';
    shot.addEventListener('click', open);
  }
});

/* ---------- Filter chips ---------- */
const counts = {};
projects.forEach((p) => p.langs.forEach((l) => { counts[l] = (counts[l] || 0) + 1; }));
const langs = Object.keys(counts).sort((a, b) => a.localeCompare(b));

const filterBar = document.getElementById('filterBar');
const noResults = document.getElementById('noResults');

function makeChip(label, value, count) {
  const btn = document.createElement('button');
  btn.className = 'chip' + (value === 'all' ? ' active' : '');
  btn.dataset.filter = value;
  btn.innerHTML = count != null ? `${label}<span class="count">${count}</span>` : label;
  btn.addEventListener('click', () => applyFilter(value, btn));
  return btn;
}

filterBar.appendChild(makeChip('All', 'all', projects.length));
langs.forEach((l) => filterBar.appendChild(makeChip(l, l, counts[l])));

function applyFilter(value, btn) {
  document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
  btn.classList.add('active');
  let visible = 0;
  document.querySelectorAll('.project-card').forEach((card) => {
    const cardLangs = card.dataset.langs.split('|');
    const show = value === 'all' || cardLangs.includes(value);
    card.classList.toggle('hide', !show);
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}

/* ---------- Gallery lightbox popup ---------- */
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML = `
  <div class="lb-dialog" role="dialog" aria-modal="true" aria-label="Project gallery">
    <div class="lb-head">
      <div><span class="lb-title"></span> <span class="lb-counter"></span></div>
      <button class="lb-close" type="button" aria-label="Close gallery">✕</button>
    </div>
    <div class="lb-stage">
      <button class="lb-nav lb-prev" type="button" aria-label="Previous image">‹</button>
      <img class="lb-img" alt="" />
      <button class="lb-nav lb-next" type="button" aria-label="Next image">›</button>
    </div>
    <div class="lb-thumbs"></div>
  </div>`;
document.body.appendChild(lb);

const lbImg = lb.querySelector('.lb-img');
const lbTitle = lb.querySelector('.lb-title');
const lbCounter = lb.querySelector('.lb-counter');
const lbThumbs = lb.querySelector('.lb-thumbs');
let lbImages = [];
let lbIndex = 0;

function lbShow(i) {
  lbIndex = (i + lbImages.length) % lbImages.length;
  lbImg.src = lbImages[lbIndex];
  lbCounter.textContent = `${lbIndex + 1} / ${lbImages.length}`;
  [...lbThumbs.children].forEach((t, idx) => t.classList.toggle('active', idx === lbIndex));
  const active = lbThumbs.children[lbIndex];
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function openLightbox(project) {
  lbImages = project.gallery;
  lbTitle.textContent = project.name;
  lbThumbs.innerHTML = lbImages
    .map((src, idx) => `<button class="lb-thumb" type="button" data-i="${idx}"><img src="${src}" alt="" /></button>`)
    .join('');
  [...lbThumbs.children].forEach((t) => t.addEventListener('click', () => lbShow(+t.dataset.i)));
  lbShow(0);
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
lb.querySelector('.lb-prev').addEventListener('click', () => lbShow(lbIndex - 1));
lb.querySelector('.lb-next').addEventListener('click', () => lbShow(lbIndex + 1));
lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
  else if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
});
