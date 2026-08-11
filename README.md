# Personal Portfolio Website - Aravinthasamy A

A premium, modern, accessible, and high-performance personal portfolio website built for **Aravinthasamy A**, B.Tech. Artificial Intelligence & Data Science Student. Built with pure **HTML5, CSS3, and Vanilla JavaScript**, optimized for static hosting on **GitHub Pages**.

---

## 📌 Project Overview

This portfolio showcases the academic background, hands-on internships, software development projects, technical skills, certifications, and co-curricular achievements of **Aravinthasamy A**. The website is designed with a modern glassmorphic aesthetic, dark/light theme switching, responsive typography, and WCAG accessibility standards.

- **Developer:** Aravinthasamy A
- **Degree:** B.Tech. Artificial Intelligence & Data Science (2023–2027)
- **Institution:** Indra Ganesan College of Engineering
- **Current CGPA:** 7.62 / 10
- **Email:** [aravinthasamy2006as@gmail.com](mailto:aravinthasamy2006as@gmail.com)
- **GitHub:** [https://github.com/Aravinthasamy112](https://github.com/Aravinthasamy112)
- **LinkedIn:** [https://linkedin.com/in/aravinthasamyas](https://linkedin.com/in/aravinthasamyas)

---

## ✨ Features

- **Pure Static Web Stack:** Zero frameworks or runtime dependencies (No React, Vue, Tailwind, or jQuery).
- **Responsive Layout:** Desktop-first precision with mobile-first breakpoints (supports small mobile up to 4K displays).
- **Dark & Light Mode Toggle:** Smooth theme transition with `localStorage` persistence and system preference detection.
- **Hero Typing Effect:** Dynamic rotating professional identities.
- **Accessible Modals:** Project breakdown and Certificate viewer dialogs with ESC close, focus management, and click-outside handling.
- **Mouse Glow & 3D Tilt:** Smooth cursor-following glow and card micro-interactions (respects `prefers-reduced-motion`).
- **Scroll Reveal & Active Navigation Spy:** Smooth scroll animations and automated navbar item highlighting using `IntersectionObserver`.
- **Form Validation:** Client-side form feedback and validation.
- **SEO & Schema.org Ready:** JSON-LD structured data (`Person`), OpenGraph tags, Twitter Card metadata, `robots.txt`, and `sitemap.xml`.

---

## 📁 Exact Folder Structure

```text
portfolio/
│── index.html          # Main HTML5 document with structured sections & JSON-LD
│── style.css           # Pure CSS3 stylesheet with CSS custom properties & media queries
│── script.js           # Modular vanilla JavaScript logic
│── README.md           # Comprehensive project documentation
│── robots.txt          # Web crawler configuration file
│── sitemap.xml         # XML Sitemap for search engine indexing
│── favicon.svg         # SVG monogram icon
│
└── assets/
    ├── profile.jpg     # Profile photograph (Place image here)
    ├── resume/         # Store Aravinthasamy_A_Resume.pdf
    ├── logos/          # Company / institution logos (Optional)
    ├── certificates/   # Certificate documents & PDFs
    ├── projects/       # Project screenshots & media assets
    └── icons/          # Custom SVG icons
```

---

## 🚀 How to Run Locally

Because this is a pure static HTML/CSS/JS site, no build steps, Node.js dependencies, or server setup are strictly required to view the portfolio!

### Method 1: Direct File Open
1. Clone or download the repository.
2. Double-click `index.html` to open it in any modern web browser (Chrome, Firefox, Edge, Safari).

### Method 2: Local Server (Vite / VS Code Live Server)
If editing and testing with live reloading:
- **VS Code:** Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.
- **Node/Vite Dev Server:**
  ```bash
  npm install
  npm run dev
  ```
  Open `http://localhost:3000` in your browser.

---

## 🌐 How to Deploy to GitHub Pages

To publish this portfolio live on GitHub Pages:

1. **Create GitHub Repository:**
   - Create a new public repository on GitHub named `portfolio` (or `YOUR-REPOSITORY-NAME`).

2. **Push Code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit for Aravinthasamy A"
   git branch -M main
   git remote add origin https://github.com/Aravinthasamy112/YOUR-REPOSITORY-NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - In your GitHub repository, go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select `Deploy from a branch`.
   - Select branch: `main` / folder: `/ (root)`.
   - Click **Save**.

4. **Access Your Live Website:**
   - Your website will be live at: `https://Aravinthasamy112.github.io/YOUR-REPOSITORY-NAME/`

---

## 📷 How to Add Your Assets

### 1. Adding Profile Photo
- Place your photo at `assets/profile.jpg`.
- Recommended size: Square aspect ratio (500x500px, JPG/PNG format).
- If no photo is added, the website automatically falls back to an elegant monogram avatar.

### 2. Adding Resume PDF
- Place your PDF file at `assets/resume/Aravinthasamy_A_Resume.pdf`.
- The embedded viewer and "Download Resume" buttons automatically target this file.

### 3. Adding Certificates
- Place certificate images/PDFs inside `assets/certificates/`.
- File naming suggestion: `data-analytics.pdf`, `machine-learning.jpg`, etc.

### 4. Adding Project Media
- Place project screenshots or diagrams in `assets/projects/`.

---

## 🎨 How to Customize Theme Colors

All colors are controlled via CSS Variables inside `style.css`:

```css
:root {
  --bg-primary: #0F172A;        /* Dark background */
  --bg-secondary: #1E293B;      /* Card background */
  --accent-primary: #3B82F6;    /* Primary blue accent */
  --accent-cyan: #06B6D4;       /* Cyan accent */
  --accent-emerald: #10B981;    /* Emerald green accent */
  --accent-purple: #7C3AED;     /* Purple accent */
  --text-primary: #F8FAFC;      /* Primary text */
  --text-muted: #94A3B8;        /* Muted text */
}
```

Modify these values to adjust primary background colors, highlight colors, or typography stacks.

---

## 🔍 SEO & Sitemap Configuration

Before deploying, update the following placeholders in your files:

1. **In `index.html`:**
   - Replace `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/` in OpenGraph, Twitter, and JSON-LD meta tags with your actual deployed URL (e.g. `https://Aravinthasamy112.github.io/portfolio/`).
2. **In `sitemap.xml`:**
   - Replace `<loc>https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/</loc>` with your live GitHub Pages URL.
3. **In `robots.txt`:**
   - Update `Sitemap: https://Aravinthasamy112.github.io/portfolio/sitemap.xml`.

---

## ♿ Accessibility & Performance

- **WCAG Compliant:** Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **Focus Management:** Visible focus indicators (`:focus-visible`) across all interactive controls.
- **Keyboard Friendly:** Modals close via `ESC`, tab focus traps, hamburger menu toggles with `aria-expanded`.
- **Reduced Motion:** Respects user's system animation preference (`prefers-reduced-motion: reduce`).
- **Fast Load Speed:** Zero external JS dependencies, asynchronous font loading, and GPU-accelerated CSS properties.

---

## 🌐 Browser Support

- Google Chrome (latest)
- Mozilla Firefox (latest)
- Apple Safari (latest)
- Microsoft Edge (latest)
- iOS Safari & Android Chrome

---

© 2026 Aravinthasamy A. All rights reserved.
