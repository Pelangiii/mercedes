<div align="center">
  <img src="assets/New%20logo.png" alt="Mercedes-Benz Star" width="64" height="64" />
  <h1>Mercedes-Benz — Heritage, 3D Evolution &amp; Formula 1</h1>
  <p>
    A modern, responsive editorial showcase celebrating 140 years of Mercedes-Benz heritage,
    a frameless 3D car evolution timeline (1886–2026), and the 2026 Double World Champion
    Mercedes-AMG PETRONAS Formula One Team.
  </p>

  <p>
    <a href="https://pelangiii.github.io/mercedes/" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Demo-pelangiii.github.io%2Fmercedes-00D2BE?style=for-the-badge&logo=githubpages&logoColor=000000" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JavaScript" />
  </p>
</div>

<br />

![Mercedes-Benz Website Redesign — Desktop & Mobile Hero Showcase](docs/preview-hero.png)

---

## Overview

Built with **zero framework overhead** using semantic HTML5, modern CSS3, and pure Vanilla JavaScript, this project transforms a legacy static site into a refined luxury automotive and motorsport web experience. Every interaction—from the horizontal 3D evolution drag-carousel and live site-wide search to the game-inspired F1 Driver Telemetry HUD—is crafted natively for smooth performance across desktop and mobile viewports.

**Live Website:** [https://pelangiii.github.io/mercedes/](https://pelangiii.github.io/mercedes/)

---

## Key Features

- **Adaptive Hero Experience**
  - Full-bleed, trimmed 1080p driving background video on desktop with balanced scrim lighting and quick division shortcuts (`EQ`, `///AMG`, `MAYBACH`).
  - Automatically switches to a metallic **Mercedes-Benz star pattern** backdrop on mobile devices for instant loading and visual clarity.
- **Frameless 3D Car Evolution Timeline (1886 – 2026)**
  - Interactive horizontal drag-and-swipe showcase with a custom floating `Drag` cursor, monumental background era watermarks, and peeking adjacent vehicles.
  - Curated across five landmark icons: **1886 Benz Patent-Motorwagen**, **1954 300 SL "Gullwing"**, **1963 600 "Large Mercedes"**, **1981 S-Class (W 126)**, and **2026 EQS Flagship Electric**, each with an expandable **Discover** story modal.
- **2026 Mercedes-AMG PETRONAS F1 Hub**
  - Animated all-time **Formula 1 Championship Record** counters (`9` Constructors' Titles, `10` Drivers' Titles, `144` Grand Prix Wins, `156` Pole Positions, `337` Podium Finishes).
  - **Interactive Driver Telemetry HUD:** Game-inspired character selector featuring transparent full-body cutouts of **#12 Andrea Kimi Antonelli** and **#63 George Russell**, official national flags, grounded studio floor shadows, and switchable **Performance**, **2026 Season**, and **Career** stat bars.
- **Editorial Journal, 2026 Partners & Voices**
  - Updated 2026 Formula 1 dispatches, a tiered Swiss hairline wall showcasing **16 official 2026 monochrome partners** (*Title/Principal* + *Official Team Partners*), and a swipeable **Testimonials** carousel.
- **Live Site-Wide Search & Responsive UX**
  - Instant search overlay (navbar search icon or `/` keyboard shortcut) with live filtering, `Clear` / `Go` controls, and `Enter`-to-navigate directly to matching eras, drivers, or sections.
  - Sticky scroll-spy navigation, accessible mobile slide-in drawer, and `prefers-reduced-motion` support.

---

## Showcase Previews

<table>
  <tr>
    <td>
      <img src="docs/preview-highlights.png" alt="3D Evolution Timeline and Interactive F1 Driver HUD" />
      <p align="center"><sub><strong>Interactive Highlights:</strong> Frameless 3D Car Evolution &amp; 2026 AMG F1 Driver HUD</sub></p>
    </td>
    <td>
      <img src="docs/preview-responsive.png" alt="2026 Official Partners and Mobile-First Experience" />
      <p align="center"><sub><strong>Responsive System:</strong> Official 2026 Partners Wall &amp; Mobile Experience</sub></p>
    </td>
  </tr>
</table>

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Structure** | Semantic HTML5, accessible ARIA landmarks & modals |
| **Styling** | Modern CSS3 (Custom Properties, Grid, Flexbox, `clamp()` fluid typography, `mix-blend-mode`) |
| **Interactivity** | Vanilla JavaScript (ES6+, Pointer Events drag physics, IntersectionObserver count-up & scroll reveals) |
| **Typography** | `Cormorant Garamond` (brand serif) & `Plus Jakarta Sans` (editorial UI) |
| **Deployment** | GitHub Actions → GitHub Pages (`.github/workflows/static.yml`) |

---

## Project Structure

```text
mercedes/
├── .github/
│   └── workflows/
│       └── static.yml          # Automated GitHub Pages deployment on push to main
├── assets/
│   ├── partners/               # Official monochrome SVG partner logos (2026 roster)
│   ├── driver-*-cutout.png     # Transparent full-body F1 driver cutouts
│   ├── evo-*.jpg               # 3D side-profile evolution renders (1886–2026)
│   ├── EAKK.mp4                # Trimmed 1080p desktop hero background video
│   ├── hero-mobile-pattern.jpg # Metallic Mercedes-Benz star pattern for mobile hero
│   └── ...                     # Museum, F1, Journal & Portrait imagery
├── docs/
│   ├── preview-hero.png        # README showcase visuals
│   ├── preview-highlights.png
│   └── preview-responsive.png
├── index.html                  # Main semantic markup
├── style.css                   # Responsive design system & animations
├── script.js                   # Evolution drag-carousel, Driver HUD, Search & Carousel logic
└── README.md
```

---

## Run Locally

Since this is a pure static site with zero build dependencies, you can run it locally in seconds:

```bash
# Clone the repository
git clone https://github.com/Pelangiii/mercedes.git
cd mercedes

# Start a local static server
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Deployment

Every push to the `main` branch automatically triggers the **Deploy static content to Pages** workflow (`.github/workflows/static.yml`) and publishes the latest build to:

**[https://pelangiii.github.io/mercedes/](https://pelangiii.github.io/mercedes/)**

---

## Author & Disclaimer

Designed & developed by **Pelangi Pagi** ([@Pelangiii](https://github.com/Pelangiii)).

> **Disclaimer:** This is an independent non-commercial web design and front-end portfolio showcase. *Mercedes-Benz*, *Mercedes-AMG*, *Mercedes-Maybach*, *Mercedes-EQ*, *PETRONAS*, and all featured partner names and logos are trademarks of their respective owners.
