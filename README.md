<h1 align="center">🌐 Personal Portfolio — Bradford Lester D. Bonto</h1>

<p align="center">
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-Structure-E34F26?logo=html5&logoColor=white" alt="HTML5" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3&logoColor=white" alt="CSS3" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" /></a>
  <a href="https://firebase.google.com/"><img src="https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black" alt="Firebase" /></a>
  <img src="https://img.shields.io/badge/status-live-brightgreen" alt="Status" />
</p>

<p align="center">
  A custom-built personal portfolio for an <b>IT Operations & Infrastructure Specialist</b>, featuring a cinematic dark-blue theme, glassmorphism UI, canvas-based ambient animations, and a fully responsive single-page layout — deployed on Firebase Hosting.
</p>

## 📌 What It Does

- **Single-Page Architecture** – All sections (Home, About, Expertise, Work, Experience, Achievements, Gallery, Music, Contact) live in one `index.html` with smooth scroll navigation.
- **Cinematic Dark-Blue Theme** – A "Midnight Technology" palette layered via `theme.css` over `style.css`, using CSS custom properties, glassmorphism cards, and subtle border glows.
- **Canvas Ambient Background** – `script.js` drives an animated particle/light-leak canvas (`#ambientCanvas`) that reacts to scroll velocity.
- **Interactive Navigation** – Mobile drawer, scroll-tracking nav highlighting, preloader, and copy-to-clipboard actions.
- **Gallery & Music Sections** – A cinematic image gallery and an embedded Spotify player with soundtrack autoplay logic.
- **Contact Form** – Client-side contact form handling with validation.

## 🛠️ Tech Stack

| Layer | Tool / Framework |
|---|---|
| **Markup** | HTML5 (semantic, single-page) |
| **Styling** | CSS3 — custom properties, flexbox, grid, clamp()-based fluid typography |
| **Theme Layer** | `theme.css` — "Midnight Technology" overrides on top of `style.css` |
| **Interactivity** | Vanilla JavaScript (`script.js`, `enhance.js`) — no JS framework |
| **Typography** | Space Grotesk, Inter, IBM Plex Mono (via CSS `@import` / font stacks) |
| **Hosting** | Firebase Hosting (`.firebaserc`, `firebase.json`) |
| **Assets** | JPG/PNG portraits, GIF animation grid, SVG favicons, PDF resume |

## 🚀 Getting Started

### Prerequisites

No build step required — this is a static site.

```bash
# 1. Clone the repository
git clone https://github.com/Lester105/Personal-Portfolio.git
cd Personal-Portfolio

# 2. Open index.html in a browser
#    (or serve it locally)
