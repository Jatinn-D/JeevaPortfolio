# 🎨 Jeeva — Portfolio 2.0

> **VISIONARYBLEND | DESIGN ART**  
> A cinematic, dark-themed personal portfolio for Graphic Designer Jeevanantham — built with React, Framer Motion, Lenis, and Tailwind CSS.

---

## ✨ Features

- 🎬 **Preloader animation** — branded progress screen before the site reveals
- 🔤 **Per-letter hero entrance** — each character of "JEEVA" flies in on load with 3D perspective
- 🔡 **Per-letter scroll reveal** — every section heading splits letter-by-letter as you scroll
- 🧈 **Lenis smooth scrolling** — buttery, physics-based scroll with custom easing
- 🎭 **Framer Motion animations** — staggered reveals, fade-ups, scale transitions throughout
- 🖱️ **Custom cursor** — magnetic ring + dot cursor on desktop
- 📜 **Marquee strip** — rolling skills ticker between sections
- 🖼️ **Gallery lightbox** — click any poster to open a full-screen modal
- 📬 **Contact form** — animated send with loading + success states
- 📱 **Fully responsive** — mobile menu with clip-path animation
- 🌑 **Dark theme** — `#0d0d0d` base with `#c8f240` (neon chartreuse) accents
- 🅰️ **Bebas Neue + Poppins** — exact fonts from the original design

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev) | UI framework |
| [Vite](https://vitejs.dev) | Build tool & dev server |
| [Tailwind CSS v3](https://tailwindcss.com) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [@studio-freight/lenis](https://github.com/studio-freight/lenis) | Smooth scrolling |
| [react-icons](https://react-icons.github.io/react-icons/) | Icon library |

---

## 📁 Project Structure

```
jeeva-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AnimatedText.jsx   # HeroText, SplitText, SplitWords, FadeUp
│   │   ├── Navbar.jsx         # Sticky nav + mobile hamburger menu
│   │   ├── Loader.jsx         # Preloader with progress bar
│   │   ├── CustomCursor.jsx   # Magnetic cursor (desktop)
│   │   ├── Hero.jsx           # Hero section with name animation
│   │   ├── Marquee.jsx        # Rolling skills ticker
│   │   ├── About.jsx          # Bio + skill bars
│   │   ├── Projects.jsx       # Project cards (Movie Poster, Product Design)
│   │   ├── Gallery.jsx        # Masonry poster grid + lightbox
│   │   ├── Contact.jsx        # Contact form + social links
│   │   └── Footer.jsx         # Footer with nav + brand
│   ├── hooks/
│   │   └── useLenis.js        # Lenis smooth scroll setup
│   ├── App.jsx                # Root component — wires everything
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles + Tailwind directives
├── index.html                 # HTML shell with Google Fonts
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher  
- **npm** v9 or higher (comes with Node.js)

Check your versions:
```bash
node -v
npm -v
```

---

### Installation

**1. Extract the zip file**
```bash
unzip jeeva-portfolio.zip
cd jeeva-portfolio
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the development server**
```bash
npm run dev
```

**4. Open in browser**
```
http://localhost:5173
```

That's it — the site runs locally with hot reload! 🎉

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder. Preview the production build:

```bash
npm run preview
```

---

## 🖼️ Adding Your Real Images

The project currently uses Unsplash placeholder images. Replace them with your actual work:

### Hero Photo
Open `src/components/Hero.jsx` and replace the `PHOTO_URL`:
```js
// Line 9 — replace with your photo path or URL
const PHOTO_URL = '/images/jeeva-photo.jpg'
```
Put your image in the `public/images/` folder.

### Gallery Posters
Open `src/components/Gallery.jsx` and replace each `image:` URL in the `galleryItems` array:
```js
{
  id: 1,
  title: 'ரேகை (Rekai)',
  type: 'Movie Poster',
  aspect: 'tall',
  image: '/images/rekai-poster.jpg',  // ← your file
},
```

### Project Thumbnails
Open `src/components/Projects.jsx` and replace the `image:` values in the `projects` array similarly.

---

## 🎨 Customisation

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  accent: '#c8f240',   // ← neon chartreuse (change if you want)
  dark:   '#0d0d0d',
  darkcard: '#141414',
  muted:  '#888888',
},
```

### Fonts
The fonts are loaded in `index.html` via Google Fonts:
- **Bebas Neue** — display/headings
- **Poppins** — body text

Change them in `index.html` and update `tailwind.config.js > theme.extend.fontFamily`.

### Personal Info
Update your details in the following files:
| File | What to change |
|------|---------------|
| `Hero.jsx` | Name, title, intro text, social links |
| `About.jsx` | Bio paragraph, skill names and percentages |
| `Projects.jsx` | Project titles, descriptions, tool icons |
| `Gallery.jsx` | Poster titles, types, images |
| `Contact.jsx` | Email address, location |
| `Footer.jsx` | Email address |

### Social Links
Search for `href: '#'` across components and replace with your actual URLs.

---

## 🌐 Deployment

### Vercel (recommended — free)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

### GitHub Pages
```bash
npm install -D gh-pages
```
Add to `package.json` scripts:
```json
"deploy": "gh-pages -d dist"
```
Then:
```bash
npm run build
npm run deploy
```

---

## 💡 Animation Notes

| Animation | Where | How |
|-----------|-------|-----|
| Hero name entrance | `HeroText` in `AnimatedText.jsx` | Plays immediately on load, no scroll needed |
| Per-letter scroll reveal | `SplitText` in `AnimatedText.jsx` | Triggers when element enters viewport |
| Skill bars | `About.jsx > SkillBar` | Width animates from 0 on scroll |
| Project cards | `Projects.jsx > ProjectCard` | Fade + slide-up on scroll |
| Gallery items | `Gallery.jsx > GalleryItem` | Staggered fade-in on scroll |
| Preloader exit | `Loader.jsx` | Clip-path wipe upward |
| Mobile menu | `Navbar.jsx` | Circular clip-path expand |
| Lenis config | `hooks/useLenis.js` | Duration 1.4s, exponential easing |

---

## 📝 License

This project is personal portfolio code — feel free to adapt it for your own use.  
Design concept by **Jeevanantham (Jeeva)** — please credit if you share publicly.

---

<div align="center">
  <p><strong>Portfolio 2.0 © 2025 JEEVA</strong></p>
  <p><em>VISIONARYBLEND · DESIGN ART</em></p>
</div>
