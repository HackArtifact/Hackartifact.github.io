import os

# (filename, title, gradient start, gradient end)
items = [
    ("swey.svg",      "SWEY Online Shopping", "#7c5cff", "#00d4ff"),
    ("icompare.svg",  "iCompare",             "#00d4ff", "#7c5cff"),
    ("portfolio.svg", "Portfolio Website",    "#ff6ad5", "#7c5cff"),
    ("project4.svg",  "Project Four",         "#5cff9d", "#00d4ff"),
    ("project5.svg",  "Project Five",         "#ffb35c", "#ff6ad5"),
    ("project6.svg",  "Project Six",          "#7c5cff", "#5cff9d"),
]

tmpl = '''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{a}"/>
      <stop offset="1" stop-color="{b}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="#11131f"/>
  <rect x="16" y="16" width="768" height="468" rx="18" fill="url(#g)" opacity="0.18"/>
  <rect x="16" y="16" width="768" height="468" rx="18" fill="none" stroke="url(#g)" stroke-width="2" opacity="0.5"/>
  <!-- fake browser chrome -->
  <circle cx="56" cy="56" r="7" fill="#ff5f57"/>
  <circle cx="80" cy="56" r="7" fill="#febc2e"/>
  <circle cx="104" cy="56" r="7" fill="#28c840"/>
  <rect x="140" y="46" width="600" height="20" rx="10" fill="#ffffff" opacity="0.08"/>
  <text x="400" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700"
        fill="#e7e9f0" text-anchor="middle">{title}</text>
  <text x="400" y="292" font-family="Segoe UI, Arial, sans-serif" font-size="18"
        fill="#9aa0b4" text-anchor="middle">Screenshot placeholder</text>
</svg>
'''

here = os.path.dirname(os.path.abspath(__file__))
for fname, title, a, b in items:
    with open(os.path.join(here, fname), "w", encoding="utf-8") as f:
        f.write(tmpl.format(title=title, a=a, b=b))
    print("wrote", fname)
