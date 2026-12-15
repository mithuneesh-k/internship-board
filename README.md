# Internship Board

An accessible, responsive internship listing interface built with plain HTML, CSS and JavaScript (no framework).

**Live preview:** _add your deployed URL here_

## Features
- Cards rendered from `data.json` (reusable record shape: title, company, domain, mode, location, duration, stipend, deadline, skills, summary)
- Search by title, company, domain or skill; filter by domain and work mode; sort by deadline or title
- Loading, empty and error states (with retry)
- Keyboard accessible: skip link, visible focus, labelled controls, native `<dialog>` details with focus return, `aria-live` result count, Esc clears search
- Responsive grid: 1 column (mobile), 2 (tablet), 3 (desktop); dark mode and reduced-motion support

## Run locally
`fetch` needs a server, so don't open `index.html` directly:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Push to GitHub, then enable GitHub Pages (Settings → Pages → main branch / root), or import the repo into Vercel/Netlify.

## Screenshots
Add mobile, tablet and desktop screenshots to `screenshots/` and link them here:

![Mobile](screenshots/mobile.png)
![Tablet](screenshots/tablet.png)
![Desktop](screenshots/desktop.png)

## Accessibility checklist
- [x] Semantic landmarks (`header`, `main`, `footer`, `section`, `article`)
- [x] Every input has a visible `<label>`
- [x] Full keyboard operation, 44px touch targets
- [x] Colour contrast checked in light and dark themes (verify with Lighthouse)

## Note
Records are fictional. Swap in the supplied seed JSON by replacing `data.json` (adjust field names in `app.js` if they differ).
