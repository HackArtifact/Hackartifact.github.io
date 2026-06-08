# Brandon Filmer — Portfolio

My personal portfolio site — a responsive, animated showcase of my work, skills, and where I'd love to work next. Built with plain HTML, CSS, and JavaScript (no build step, no dependencies).

🔗 **Live site:** https://hackartifact.github.io/

## Pages

| Page | Description |
|------|-------------|
| **Home** (`index.html`) | Hero, about, work-experience timeline, animated skill-proficiency bars, and a CV download. |
| **Work** (`work.html`) | Floating project screenshots up top, then a grid of all projects that can be **filtered by language**. |
| **Where I Work** (`map.html`) | An interactive world map of the cities I'm open to relocating to, plus remote roles — grouped by region. |

## Features

- 🎨 Modern dark theme with gradient accents and an animated grid background
- ✨ Scroll-reveal animations, count-up stats, and animated skill bars
- 🗺️ Interactive world map ([jsVectorMap](https://jvm.kazmap.com/)) with pulsing markers, scroll-to-zoom, and region grouping
- 🏷️ Language filter on the projects page (chips generated automatically from project data)
- 📄 Downloadable CV
- 📱 Fully responsive

## Tech

- **HTML5 / CSS3** — custom properties, grid & flexbox, no framework
- **Vanilla JavaScript** — `IntersectionObserver` for animations, data-driven rendering
- **[jsVectorMap](https://jvm.kazmap.com/)** (via CDN) — the world map
- **Google Fonts** — Sora & Inter

## Project structure

```
.
├── index.html          # Home
├── work.html           # Projects (filterable)
├── map.html            # Work-location map
├── css/
│   ├── style.css       # Global styles & theme tokens
│   ├── work.css        # Projects page
│   └── map.css         # Map page
├── js/
│   ├── main.js         # Home animations
│   ├── work.js         # Project data + filtering
│   └── map.js          # Map config + location data
└── assets/
    ├── cv.pdf          # Downloadable CV
    ├── profile.jpg     # Profile photo
    └── projects/       # Project screenshots
```

## Customising the content

Most content is data-driven, so you rarely touch the HTML:

- **Projects** — edit the `projects` array at the top of [`js/work.js`](js/work.js). Each entry has a `name`, `image`, `description`, `langs` (which auto-build the filter chips), and an optional `link`.
- **Work locations** — edit the `locations` array in [`js/map.js`](js/map.js). Each has a `name`, `country`, `region` (used for grouping), `coords` (`[lat, lng]`), and an optional `remote: true`.
- **Skills & proficiency** — update the `data-level` attribute and the `%` text in the skills section of [`index.html`](index.html).
- **Theme colours** — change the `--accent` / `--accent-2` variables in [`css/style.css`](css/style.css).

## Running locally

It's a static site, so any static server works. For example:

```bash
# Python 3
python -m http.server 5500
```

Then open <http://localhost:5500>.

## Deployment

Hosted with **GitHub Pages** straight from the default branch of this repository.

---

© Brandon Filmer · Johannesburg, South Africa
