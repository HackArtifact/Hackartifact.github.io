document.getElementById('year').textContent = new Date().getFullYear();

/* ===========================================================
   EDIT ME — Your projects.
   - image:   path to a screenshot (replace the SVG placeholders
              in assets/projects/ with your own PNG/JPG screenshots)
   - langs:   languages/tech used (these power the filter chips)
   - link:    optional URL; remove the property to hide the link
   =========================================================== */
const projects = [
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
    langs: ['C#', '.NET', 'TypeScript', 'HTML/CSS'],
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
    name: 'Portfolio Website',
    image: 'assets/projects/portfolio.svg',
    description: 'This very portfolio — a responsive, animated personal site with an interactive world map and a filterable project showcase.',
    langs: ['JavaScript', 'HTML/CSS'],
    link: '#',
  },
  {
    name: 'Project Four',
    image: 'assets/projects/project4.svg',
    description: 'Short description of your project goes here. Explain what it does, the problem it solves, and your role.',
    langs: ['Python', 'SQL'],
    link: '#',
  },
  {
    name: 'Project Five',
    image: 'assets/projects/project5.svg',
    description: 'Short description of your project goes here. Explain what it does, the problem it solves, and your role.',
    langs: ['Java'],
    link: '#',
  },
  {
    name: 'Project Six',
    image: 'assets/projects/project6.svg',
    description: 'Short description of your project goes here. Explain what it does, the problem it solves, and your role.',
    langs: ['React', 'Node.js'],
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
  const link = p.link ? `<a class="project-link" href="${p.link}" target="_blank" rel="noopener">View project</a>` : '';
  card.innerHTML = `
    <div class="project-shot"><img src="${p.image}" alt="${p.name} screenshot" loading="lazy" /></div>
    <div class="project-body">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="project-langs">${p.langs.map((l) => `<span class="lang">${l}</span>`).join('')}</div>
      ${link}
    </div>`;
  grid.appendChild(card);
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
