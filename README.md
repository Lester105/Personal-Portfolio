I checked your **Personal-Portfolio** repository. It's a custom-built, static portfolio site deployed on **Firebase Hosting**, using **vanilla HTML, CSS, and JavaScript** — no React, Vue, or other JS framework. The design leans on a "Midnight Technology" dark-blue theme with glassmorphism, custom CSS variables, and cinematic canvas animations.

Here's a README and About section in the same style as your previous repos.

---

## About Section (for the GitHub "About" sidebar)

> A custom-built, dark-themed IT portfolio for Bradford Lester D. Bonto — static HTML/CSS/JS with cinematic animations, glassmorphism UI, and Firebase Hosting deployment.

---

## README.md

```markdown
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
```

### Optional: Serve locally

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

### Deploy to Firebase Hosting

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Log in
firebase login

# 3. Deploy
firebase deploy
```

The `.firebaserc` and `firebase.json` files are already configured for the project.

## 📁 Project Structure

```
├── index.html                        # Single-page portfolio markup
├── style.css                         # Base styles, layout, color system
├── theme.css                         # "Midnight Technology" theme overrides
├── script.js                         # Core interactivity (nav, canvas, modals, players)
├── enhance.js                        # Additional visual enhancements / particles
├── firebase.json                     # Firebase Hosting config
├── .firebaserc                       # Firebase project alias
├── favicon-32.png / favicon-192.png  # Favicons
├── favicon.svg / apple-touch-icon.png
├── Bradford_Bonto_Resume.pdf
├── Resume_BradfordBonto (IT Specialist).pdf
├── bradford-*.jpg                    # Portrait / action / casual / wide photos
├── hero-city-night.jpg               # Hero background image
├── Cinematic Café Portrait Animation Grid.gif
└── 469934993_*.jpg, 481826234_*.jpg, ...  # Gallery images
```

## 🎨 Design Notes

- **Palette:** Midnight Navy `#081321` → Deep Ocean `#10243b` → Electric Blue `#4c9be8` → Silver `#d5dee8`.
- **Fonts:** `Space Grotesk` (display), `Inter` (body), `IBM Plex Mono` (labels/mono).
- **Motion:** All transitions use `cubic-bezier(0.16, 1, 0.3, 1)` for a smooth, editorial feel.
- **Atmosphere:** Canvas light-leaks + dust motes + scroll-velocity reaction create a cinematic, "alive" background without heavy libraries.

## 💡 Why No Framework?

This portfolio intentionally uses **vanilla HTML/CSS/JS** instead of React or Vue to:

- Keep the bundle **zero-dependency** and fast to load.
- Demonstrate **fundamental front-end control** (canvas animation, DOM manipulation, CSS architecture).
- Allow **full creative control** over the cinematic visual system without framework overhead.

## 📄 License

This project is a personal portfolio and is not licensed for redistribution. All personal photos, resume files, and branding belong to Bradford Lester D. Bonto.

---

<p align="center"><i>Built with vanilla HTML, CSS, and JavaScript — deployed on Firebase Hosting.</i></p>
```

---

### Key points about the stack

- **No JS framework** — everything is hand-written vanilla JavaScript (canvas animation, mobile drawer, Spotify player, modals).
- **No CSS framework** — the styling is a custom design system using CSS custom properties, layered with `theme.css`.
- **Firebase Hosting** — the `.firebaserc` and `firebase.json` confirm deployment config, but there's no Firebase SDK usage for auth or database in the site itself.
- **Fonts** — loaded via CSS font stacks (`Space Grotesk`, `Inter`, `IBM Plex Mono`) rather than a JS library.
