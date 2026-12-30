markdown
# Education Pro — Translation & Content Solutions Landing Page

A responsive, high-performance landing page for **Education Pro**, a company providing professional translation, localization, and tailored content creation services. Built with semantic HTML5, modular SCSS (BEM), and vanilla JavaScript, achieving **100 / 100 / 100 / 100** scores in Google Lighthouse & PageSpeed Insights across both desktop and mobile viewports.

🔗 **[Live Demo on GitHub Pages](https://yurii-frontend25.github.io/portfolio/education-pro-2)**

---

## 📊 Lighthouse & PageSpeed Audit Results

| Device | Performance | Accessibility | Best Practices | SEO |
| :--- | :---: | :---: | :---: | :---: |
| **Desktop** | 🟢 **100** | 🟢 **100** | 🟢 **100** | 🟢 **100** |
| **Mobile** | 🟢 **100** | 🟢 **100** | 🟢 **100** | 🟢 **100** |

![Lighthouse Mobile Score](screenshots/lighthouse-mobile-score.png)

---

## ✨ Key Features & Engineering Highlights

* **Semantic HTML5 & Accessibility (WCAG AA):**
  * Proper landmark structure (`<header>`, `<main>`, `<section>`, `<nav>`, `<address>`, `<footer>`) and logical heading hierarchy (`<h1>` → `<h3>`).
  * Full keyboard navigation support with clear `:focus-visible` outlines, dynamic ARIA state synchronization (`aria-expanded`, `aria-label`), `Escape` key menu dismissal, and WCAG AA compliant color contrast.
* **Performance & Asset Optimization (`CLS: 0`):**
  * Next-gen **WebP** images wrapped in `<picture>` elements with optimized fallbacks.
  * Prioritized LCP loading (`fetchpriority="high"`) for above-the-fold hero assets and native lazy loading (`loading="lazy"`, `decoding="async"`) for below-the-fold sections.
  * Decorative typographic accents rendered via CSS pseudo-elements (`::before`, `::after`) to keep the DOM clean and lightweight.
* **Fluid Responsive Architecture (`1920px` → `320px`):**
  * Modular **SCSS** structured by **BEM** methodology using fluid `toRem()` and `adaptiveValue()` mixins (`clamp()`) for seamless scaling across all screen sizes without horizontal overflow.
  * Hardware-accelerated sticky header transition on scroll using `color-mix()` and dynamic staggered mobile menu animations driven by CSS custom properties (`--i`).

---

## 🛠️ Tech Stack

* **Markup:** Semantic HTML5
* **Styling:** SCSS / CSS3 (Flexbox, CSS Grid, Custom Properties, `color-mix()`, Fluid Typography)
* **Scripting:** Vanilla JavaScript (ES6+)
* **Optimization:** WebP / SVGOMG, Google Lighthouse & PageSpeed Insights

---

## 📁 Project Structure

```text
education-pro-2/
├── css/
│   └── style.css
├── img/
│   ├── experience/
│   ├── favicon/
│   ├── hero/
│   ├── partner/
│   ├── proof/
│   └── trusted/
├── js/
│   └── main.js
├── screenshots/
│   └── lighthouse-mobile-score.png
├── index.html
└── README.md
```