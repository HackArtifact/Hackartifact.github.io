document.getElementById('year').textContent = new Date().getFullYear();

/* ===========================================================
   EDIT ME: Add the cities/regions you'd love to work in.
   coords are [latitude, longitude].  remote: true => "Remote" badge.
   =========================================================== */
const locations = [
  // South Africa (home base)
  { name: 'Cape Town',    country: 'South Africa', region: 'Africa', coords: [-33.9249, 18.4241] },
  { name: 'Johannesburg', country: 'South Africa', region: 'Africa', coords: [-26.2041, 28.0473] },
  // Western / Central EU (relocation)
  { name: 'Berlin',     country: 'Germany',        region: 'Europe', coords: [52.5200, 13.4050] },
  { name: 'Amsterdam',  country: 'Netherlands',    region: 'Europe', coords: [52.3676, 4.9041]  },
  { name: 'Munich',     country: 'Germany',        region: 'Europe', coords: [48.1351, 11.5820] },
  { name: 'Zurich',     country: 'Switzerland',    region: 'Europe', coords: [47.3769, 8.5417]  },
  // Nordics (relocation)
  { name: 'Stockholm',  country: 'Sweden',         region: 'Europe', coords: [59.3293, 18.0686] },
  { name: 'Copenhagen', country: 'Denmark',        region: 'Europe', coords: [55.6761, 12.5683] },
  { name: 'Oslo',       country: 'Norway',         region: 'Europe', coords: [59.9139, 10.7522] },
  // UK & Ireland (relocation)
  { name: 'London',     country: 'United Kingdom', region: 'Europe', coords: [51.5074, -0.1278] },
  { name: 'Dublin',     country: 'Ireland',        region: 'Europe', coords: [53.3498, -6.2603] },
  { name: 'Manchester', country: 'United Kingdom', region: 'Europe', coords: [53.4808, -2.2426] },
  // Remote roles
  { name: 'New York',      country: 'United States', region: 'North America', coords: [40.7128, -74.0060], remote: true },
  { name: 'San Francisco', country: 'United States', region: 'North America', coords: [37.7749, -122.4194], remote: true },
  { name: 'Sydney',        country: 'Australia',     region: 'Australia',     coords: [-33.8688, 151.2093], remote: true },
];

// Build the interactive map
const map = new jsVectorMap({
  selector: '#map',
  map: 'world',
  zoomButtons: true,
  zoomOnScroll: true,
  backgroundColor: 'transparent',
  regionStyle: {
    initial: { fill: '#222640', stroke: '#0a0b14', strokeWidth: 0.4 },
    hover:   { fill: '#2e3357' },
  },
  markers: locations.map((l) => ({ name: `${l.name}, ${l.country}`, coords: l.coords })),
  markerStyle: {
    initial: { fill: '#7c5cff', stroke: '#ffffff', strokeWidth: 1.5, r: 6 },
    hover:   { fill: '#00d4ff', r: 8 },
  },
  markerLabelStyle: { initial: { fontFamily: 'Inter', fontSize: 12, fill: '#e7e9f0' } },
  onMarkerTooltipShow(event, tooltip, index) {
    const l = locations[index];
    const badge = l.remote ? ' · <span style="color:#00d4ff">Remote</span>' : '';
    tooltip.text(`<strong>${l.name}</strong><br>${l.country}${badge}`, true);
  },
});

// Tint the "remote" markers cyan so they read as a separate category.
setTimeout(() => {
  document.querySelectorAll('#map .jvm-marker').forEach((el, i) => {
    if (locations[i] && locations[i].remote) el.style.fill = '#00d4ff';
  });
}, 0);

// Build the side list, grouped by region (alphabetical), cities alphabetical within
const listEl = document.getElementById('locList');
const regions = [...new Set(locations.map((l) => l.region))].sort((a, b) => a.localeCompare(b));

regions.forEach((region) => {
  const heading = document.createElement('li');
  heading.className = 'loc-group';
  heading.textContent = region;
  listEl.appendChild(heading);

  locations
    .filter((l) => l.region === region)
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((l) => {
      const li = document.createElement('li');
      const badge = l.remote ? '<span class="loc-badge">Remote</span>' : '';
      li.innerHTML = `<span class="loc-pin${l.remote ? ' remote' : ''}"></span><span class="loc-name">${l.name}</span>${badge}<span class="loc-country">${l.country}</span>`;
      li.addEventListener('mouseenter', () => {
        const b = l.remote ? ' · <span style="color:#00d4ff">Remote</span>' : '';
        map.tooltip.text(`<strong>${l.name}</strong><br>${l.country}${b}`, true);
      });
      listEl.appendChild(li);
    });
});

// Keep the map sized correctly on resize
window.addEventListener('resize', () => map.updateSize());
