# 🌍 Rebel Rover — Multi-Page Travel Agency Website

A responsive, high-performance 5-page travel agency website built with semantic HTML5, modular SCSS (`@use`), and vanilla JavaScript. Engineered for **100/100 Google PageSpeed Insights** scores across all pages, full keyboard accessibility, and smooth fluid scaling across all viewports.

🔗 **[Live Demo on GitHub Pages](https://yurii-frontend25.github.io/portfolio/rebelrover/)**

---

## 🚀 Google PageSpeed Insights Audit

| Desktop (`100 / 100 / 100 / 100`) | Mobile (`100 / 100 / 100 / 100`) |
| :---: | :---: |
| ![Desktop PageSpeed Score](lighthouse-desktop-score.png) | ![Mobile PageSpeed Score](lighthouse-mobile-score.png) |

## 📊 Page-by-Page Audit Summary (GitHub Pages)

| Page | Desktop (`Perf / A11y / BP / SEO`) | Mobile (`Perf / A11y / BP / SEO`) |
| :--- | :---: | :---: |
| **Home** (`index.html`) | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` |
| **About Us** (`about.html`) | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` |
| **Package** (`package.html`) | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` |
| **Blog** (`blog.html`) | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` |
| **Contacts** (`contacts.html`) | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` |

---

## ✨ Key Features & Optimizations

- **Fluid Responsive Layout (`1920px → 320px`):** Adaptive typography and spacing powered by custom SCSS `clamp()` / `adaptiveValue` mixins with zero horizontal overflow.
- **Modular JS & On-Demand Sliders (`IntersectionObserver` + Swiper.js):**
  - Core navigation logic (`js/main.js`) is separated from slider initialization (`js/sliders.js`), loading carousel scripts only on pages that require them.
  - Three custom carousels (*Explore*, *Why Us*, and *Testimonials*) with touch gestures and keyboard navigation (`:focus-within`) dynamically load `swiper-bundle.min.js` only when scrolled into view — keeping initial Total Blocking Time near `0 ms`.
- **GPU-Friendly Animations & Asset Optimization:**
  - Next-gen **WebP** imagery wrapped in `<picture>` with explicit `width`/`height` attributes (`CLS = 0`), `fetchpriority="high"` for LCP hero banners, and native `loading="lazy"` for off-screen images.
  - Hardware-accelerated hover/focus transitions without heavy `backdrop-filter` or `drop-shadow` bottlenecks.
  - Self-hosted `.woff2` fonts (`font-display: swap`).
- **Accessibility (`100 / 100` WCAG Compliance):**
  - Semantic HTML5 landmarks, ARIA attributes (`aria-current="page"`, `role="img"`, `aria-label`), high color contrast, and an accessible mobile burger menu.
  - Thoughtful keyboard navigation with custom `:focus-visible` states and `tabindex="-1"` on inactive current-page links and breadcrumbs.

---

## 🛠 Tech Stack

- **HTML5:** Semantic markup, BEM methodology, WAI-ARIA accessibility
- **SCSS / Sass:** Modular `@use` architecture, reusable UI components, CSS Grid, Flexbox, fluid `rem` calculations
- **JavaScript (ES6+):** Vanilla JS, `IntersectionObserver` API, dynamic script loading, Swiper.js

---

## 📁 Project Structure

```text
rebelrover/
├── css/                  # Compiled stylesheets & vendor CSS
├── fonts/                # Self-hosted .woff2 fonts & icon font
├── img/                  # Optimized WebP & fallback assets
├── js/
│   ├── main.js           # Burger menu, scroll header, submenu positioning (all pages)
│   ├── sliders.js        # Lazy Swiper loader & carousel configs (index.html)
│   └── swiper-bundle.min.js
├── scss/
│   ├── fonts/            # @font-face & icon font definitions
│   ├── pages/            # Page-specific styles (index, about, package, blog, contacts)
│   ├── _colors.scss      # Color palette variables
│   ├── _common.scss      # Containers, layout wrapper, critical slider layout
│   ├── _components.scss  # Reusable UI components (.btn, .block-head, .form, .rating)
│   ├── _footer.scss      # Footer styles
│   ├── _header.scss      # Header & responsive navigation
│   ├── _mixins.scss      # Custom functions & mixins (toRem, toEm, adaptiveValue, typography)
│   ├── _reset.scss       # Modern CSS reset
│   ├── _settings.scss    # Layout grid & breakpoint variables
│   └── style.scss        # Main entry point
├── index.html
├── about.html
├── package.html
├── blog.html
└── contacts.html