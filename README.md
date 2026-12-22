# Nile & Nile

A premium, dependency-free Egyptian restaurant experience for Sheikh Zayed City, Giza.

## Run locally

From this folder, run:

```powershell
py -m http.server 4173
```

Then open `http://localhost:4173`.

## Included

- Responsive editorial restaurant website
- Menu categories and live filtering
- Add-to-bag ordering flow with checkout confirmation
- Reservation request modal
- Search suggestions across dishes and experiences
- 250-entry centralized image catalog in `app.js`
- Gallery, events, reviews, newsletter and location sections
- Mobile navigation and floating WhatsApp contact
- Semantic HTML, accessible labels, keyboard-friendly controls and responsive CSS

The app intentionally uses a zero-dependency static architecture because Node/npm are not installed in the current environment. The image catalog is ready to be moved into a Next.js image/content layer when a JavaScript toolchain is available.
