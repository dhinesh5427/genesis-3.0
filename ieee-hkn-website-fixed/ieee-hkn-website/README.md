# IEEE HKN Genesis 3.0 — Official Website

> The flagship technical symposium by **IEEE HKN Nu Eta Chapter** at **Sri Sairam Engineering College**, Chennai.

---

## Overview

Genesis 3.0 is a two-day multi-venue technical symposium featuring hands-on workshops, a 24-hour hackathon, industry talks, networking sessions, paper presentations, and more.

**Event Date:** July 12–13, 2026  
**Venue:** Sri Sairam Engineering College, West Tambaram, Chennai – 600 044  
**Registration Deadline:** July 7, 2026

---

## Project Structure

```
project/
├── index.html              # Main single-page site
├── css/
│   └── style.css           # All custom styles (design tokens, animations, components)
├── js/
│   └── script.js           # Interactivity: nav, countdown, scroll-reveal, toast
├── assets/
│   └── img/
│       ├── sairam-logo.jpg       # Sri Sairam Engineering College logo
│       └── ieee-hkn-logo.webp    # IEEE HKN Nu Eta Chapter logo
├── .vscode/
│   └── extensions.json     # Recommended VS Code extensions
├── .gitignore
└── README.md
```

---

## Getting Started

### Option 1 — VS Code + Live Server (Recommended)

1. Open the `project/` folder in **VS Code**
2. Install the **Live Server** extension (prompted automatically via `.vscode/extensions.json`)
3. Right-click `index.html` → **Open with Live Server**
4. Site opens at `http://127.0.0.1:5500`

### Option 2 — Any local server

```bash
# Python
cd project
python3 -m http.server 5500

# Node (npx)
npx serve .
```

Then visit `http://localhost:5500`.

### Option 3 — Open directly

Double-click `index.html` to open in browser. All paths are relative so fonts and assets load correctly from CDN; only local images require a server.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | Custom CSS + Tailwind CDN (utility layer) |
| Fonts | Google Fonts — Inter, Space Grotesk |
| JS | Vanilla ES6 (no framework) |
| Icons | Inline SVG |

No build step. No bundler. No dependencies to install.

---

## UI/UX Features

- **Sticky navbar** with glass blur, shadow on scroll, and both logos
- **Registration countdown** targeting July 7 deadline with "Registrations Closing Soon" pulse banner
- **Gradient theme** — primary `#4FACFE → #00F2FE`, accent `#FF7A18 → #FFB347`
- **CTA button** — shimmer gradient, glow halo on hover, scale + lift
- **Scroll-reveal animations** — IntersectionObserver, staggered delays, reduced-motion safe
- **Section alternation** — subtle background variation (`#0D1321` / `#162030`) for visual rhythm
- **Ambient orbs** and grid overlay on hero for depth
- **Mobile responsive** — hamburger nav, adaptive countdown, fluid grid

---

## Customization

### Update event / registration date
In `js/script.js`:
```js
const REG_DEADLINE = new Date('2026-07-07T23:59:59'); // registration closes
const EVENT_DATE   = new Date('2026-07-12T09:00:00'); // event starts
```

### Change colors
In `css/style.css`, edit the `:root` block:
```css
:root {
  --primary:  #4FACFE;
  --primary-2: #00F2FE;
  --accent:   #FF7A18;
  --accent-2: #FFB347;
}
```

### Add/replace logos
Drop new files in `assets/img/` and update the `src` in the `<nav>` section of `index.html`.

### Hook up registration form
In `js/script.js`, replace `handleSubmit()` with a real fetch to your backend or a form service (Formspree, Google Forms, etc.).

---

## Deployment

The site is static — deploy to any hosting service:

- **GitHub Pages** — push to `main`, enable Pages in repo settings
- **Netlify** — drag-and-drop the `project/` folder
- **Vercel** — `vercel` CLI or import from GitHub
- **Any web host** — upload all files preserving the folder structure

---

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit with clear messages
4. Open a pull request

---

## Contact

**IEEE HKN Nu Eta Chapter**  
Sri Sairam Engineering College, Chennai  
📧 ieeehkn@sairam.edu.in

---

*© 2026 IEEE HKN Nu Eta Chapter. All rights reserved.*
