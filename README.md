# Digital Heroes — Task 2: Zouk Homepage Clone

A pixel-accurate, fully responsive clone of the [Zouk](https://www.zouk.co.in/) e-commerce homepage header and hero section, built with **React** and **Tailwind CSS**, powered by **Vite**.

This project recreates the header (logo, search bar, action icons, navigation), and a full-viewport image carousel hero section with left/right arrow navigation, dot indicators, and auto-play — matching the original layout across desktop, tablet, and mobile breakpoints.

## Live Preview

> Add your deployed link here (Vercel / Netlify) once hosted.

## Features

- **Responsive header** — logo, search bar, and account/wishlist/cart icons that adapt across breakpoints
- **Navigation menu** — wraps gracefully on smaller screens
- **Full-viewport hero carousel**
  - 4 slides, each with independent badge, heading, and CTA copy
  - Left / right arrow navigation
  - Clickable dot indicators
  - Auto-advance every 6 seconds
  - Smooth crossfade transitions between slides
- **Performance-optimized image loading**
  - Only the active slide + its immediate neighbors are mounted in the DOM
  - `fetchpriority="high"` and eager loading for the first (LCP) image
  - Lazy loading for off-screen slides
  - AVIF image format for smaller payloads
- **Mobile-first responsive design** using Tailwind's utility classes throughout

## Tech Stack

| Category   | Tool                                  |
|------------|----------------------------------------|
| Framework  | [React](https://react.dev/)            |
| Build tool | [Vite](https://vitejs.dev/)            |
| Styling    | [Tailwind CSS](https://tailwindcss.com/) |
| Icons      | [lucide-react](https://lucide.dev/)    |
| Linting    | ESLint                                 |

## Project Structure

```
DigitalHeroesTask2/
├── public/               # Static assets (slide images, favicon, etc.)
├── src/
│   ├── components/       # Header, Navbar, HeroCarousel, etc.
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes bundled with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/A-verma267/DigitalHeroesTask2.git

# Move into the project directory
cd DigitalHeroesTask2

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Building for Production

```bash
npm run build
npm run preview
```

Always benchmark performance (Lighthouse, etc.) against the **production build** (`npm run preview`) rather than the dev server, since the dev server ships unminified, unbundled code that isn't representative of real-world performance.

## Performance Notes

This project was iteratively optimized based on Lighthouse audits:

- Images converted to **AVIF** and sized to their actual display dimensions
- Carousel windowing — only 2–3 slides mounted at any given time instead of all 4
- `loading="lazy"` / `fetchpriority` applied per-slide based on active state
- Avoided expensive `backdrop-filter` effects on frequently repainted elements
- Verified against Lighthouse Performance, Accessibility, Best Practices, and SEO scores

## Author

**Anshika Verma**
- GitHub: [@A-verma267](https://github.com/A-verma267)
- LinkedIn: [anshika-verma](https://www.linkedin.com/in/anshika-verma-209056314)

## License

This project is for educational/assignment purposes as part of the Digital Heroes program.
