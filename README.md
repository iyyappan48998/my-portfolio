# Iyyappan V — Cloud & DevOps Engineer Portfolio

A fast, responsive, zero-dependency static portfolio website built with semantic HTML, modern CSS, and lightweight JavaScript.

## Project Structure

- `index.html` — All portfolio content, organized into clearly commented sections.
- `styles.css` — Dark theme colors, layout grid, responsive breakpoints, and subtle transitions.
- `script.js` — Mobile navigation drawer, active section highlighting, scroll reveal, and copy-to-clipboard buttons.
- `assets/iyyappan-portrait.jpg` — Profile portrait used in the hero section.

## How to Update Content

1. **Profile Photo**: Replace `assets/iyyappan-portrait.jpg` (or update the `<img src="...">` path in `index.html`).
2. **Project Screenshots**: Add screenshot images into `assets/` and replace the `.project-placeholder` block inside each `<article class="project-card">` in `index.html` with:
   ```html
   <img src="assets/your-screenshot.png" alt="Project screenshot" class="project-screenshot" />
   ```
3. **Project Repository / Demo Links**: Replace the `<span class="link-placeholder">` elements inside `.project-links` in `index.html` with `<a class="project-link-btn" href="YOUR_URL" target="_blank" rel="noopener noreferrer">...</a>`.
4. **Theme Colors**: Adjust CSS custom properties (`--bg-base`, `--accent`, etc.) at the top of `styles.css`.
5. **Login360 Certification Title**: Update the `AWS Cloud Certification` item in the Education & Certifications section of `index.html` once you confirm the exact credential title.
