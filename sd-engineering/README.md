# SD Engineering LLC website

A static, single-page website for SD Engineering LLC. There is no build step: open `index.html` in a browser, or upload the three files (`index.html`, `styles.css`, `script.js`) to any static host (Netlify, GitHub Pages, Cloudflare Pages, or a regular web server).

## Before going live, replace the placeholders

| What | Where |
| --- | --- |
| Phone `(555) 010-0000` | `index.html` (contact section and footer, including the `tel:` links) |
| Email `info@sdengineering.example` | `index.html` (contact section and footer) and `CONTACT_EMAIL` in `script.js` |
| Office address and hours | `index.html` footer |
| Services offered | `index.html`, "Services" section: add, remove or reword to match the firm |
| Claims in "About" (licensed PE, fixed fees, same-day replies, two-business-day reply) | `index.html`: keep only what's true for the firm, and add the states where you're licensed |

## Contact form

The form checks the required fields, then opens the visitor's email app with the request filled in and addressed to `CONTACT_EMAIL`. If you'd rather receive submissions without relying on the visitor's email app, point the form at a form service (for example Formspree or Netlify Forms) and remove the submit handler in `script.js`.

## Design notes

- The page is styled like an engineering drawing sheet. The hero is an elevation of a two-storey frame that draws itself on load and ends with a red revision mark. The footer is laid out as a drawing title block.
- Colors are defined as CSS variables at the top of `styles.css`. Red (`--redline`) is used only for the revision mark and error states.
- Typeface: Archivo (Google Fonts), using its width axis for the headlines.
- Respects reduced-motion settings, has visible keyboard focus, and works down to phone width.
