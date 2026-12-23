# Ashvin Ganesh — Static Portfolio Website

A responsive, zero-build static portfolio website for **Ashvin Ganesh** built using the exact information from the provided PDF resume and styled after the studio aesthetic of `magibalan-studio.vercel.app` (dark obsidian canvas, teal & gold dual accents, Outfit / Inter / JetBrains Mono typography, dark/light theme toggle, scroll progress bar, category-filtered projects with interactive modal, education timeline, certifications, and copy-to-clipboard contact actions).

## Files
- `index.html` — Complete semantic markup
- `styles.css` — Dark/light CSS design tokens, studio layout, animations, responsive rules
- `script.js` — Theme toggle, scroll progress, reveal animations, project filters, modal drawer, copy actions, and `mailto:` contact composer
- `favicon.svg` — Custom monogram icon

## Run Locally
Double-click `index.html` in your browser, **or** serve it quickly with Python:
```powershell
cd c:\Users\Admin\.gemini\antigravity\scratch\ashvin-portfolio
python -m http.server 8090
```
Then open **http://localhost:8090**.

## Deploy
Upload the folder directly to **Vercel**, **Netlify**, or **GitHub Pages** — no build step required.
