# Aarian Kumar — Portfolio

Plain HTML / CSS / JavaScript. No build step, no dependencies.

## Structure
```
aarian-portfolio/
├── index.html
├── style.css
├── script.js              ← all editable content (projects, journey, CV path) is in CONFIG at the top
└── assets/
    ├── Aarian-Kumar-CV.pdf     ← ADD THIS (see below)
    ├── icons/favicon.svg
    └── images/
        ├── profile.jpg         ← your hero photo
        └── projects/           ← optional project screenshots
```

## Your photo
Hero uses `assets/images/profile-hd.jpg` (1600px). To swap, replace that file
with the same name (square or portrait, 800px+ wide looks sharpest).

## Your CV
Save your PDF as `assets/Aarian-Kumar-CV.pdf`. The Download CV button works automatically.
Until the file exists, visitors see a short "CV available shortly" message instead of a 404.
To use another filename, change `CONFIG.cvPath` in script.js.

## Editing content
Open `script.js` → `CONFIG`:
- `projects` — featured work. Add `image: "assets/images/projects/name.jpg"` (16:10) for a real screenshot;
  add `tech: [...]` for stack tags; add `github` ONLY for real repositories.
- `moreProjects` — the "More Work" list (WordPress, university, client and software projects).
- `journey` — timeline entries; fill `period`, `description` and `link` for TrioVerse / GWS when ready.
- `recognition` — achievements box (add LinkedIn honours here).

Dark / light mode: the toggle in the header remembers the visitor's choice.
New `tags` on projects automatically create new filter buttons.

## Run locally
Double-click `index.html`, or for a proper local server:
```
cd aarian-portfolio
python -m http.server 8000      # then open http://localhost:8000
```
(or use the VS Code "Live Server" extension)

## Deploy
Upload the folder to Netlify, Vercel, GitHub Pages or any static host.
After deploying, replace `YOUR-DOMAIN` in the Open Graph tags in index.html.

## External resources
Google Fonts only: Sora, Inter, JetBrains Mono (linked in index.html).
