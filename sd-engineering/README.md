# SD Engineering & Construction LLC landing page

A static, one-page landing site in English and Mongolian. There is no build step: open `index.html` in a browser, or upload the folder (`index.html`, `styles.css`, `script.js`, `images/`) to any static host.

## Where the content comes from

Everything on the page is taken from two public sources:

- Shunkhlai Holding's company page: https://www.sg.mn/en/business-sector/others/5/ (history, association and ministry roles, Jardin Residence, Musun Urguu, awards, email, phone, and both project images)
- The company's Facebook page: https://www.facebook.com/sdecmn/ (office address, phone, "construction project management and consulting" description)

## Please check before publishing

- **2011 vs 2016.** The Shunkhlai page says the company was founded in 2016 but has sat on the Mongolian National Construction Association board since 2011. The page repeats both as written; correct whichever is wrong.
- **Services.** The sources only say "construction project management and consulting". The three service descriptions expand on that and should be confirmed or reworded.
- **Mongolian names.** "Мөсөн өргөө" for Musun Urguu and the Mongolian translations in `script.js` should be read by a native speaker. Jardin Residence and award names are kept in English in both languages.
- **Images.** `images/musun-urguu.jpg` (a rendering) and `images/jardin-residence.jpg` were cropped from a screenshot of the Shunkhlai page at about 1070px wide. Replace them with the original, higher-resolution files.

## Languages

English text is in `index.html`. Mongolian text is in the `MN` object at the top of `script.js`, keyed by each element's `data-i18n` attribute. The page opens in Mongolian when the visitor's browser language is Mongolian, remembers their last choice, and supports direct links with `?lang=mn` or `?lang=en`.

## How the page behaves

- **Header menu.** About, Services, Projects, Partners and Contact scroll smoothly to their section on the same page. The link for the section on screen is underlined, and a thin orange progress line runs along the top.
- **Side navigation.** A column of dots on the right edge (desktop only) marks each section. The current one stretches into an orange pill, hovering a dot shows its name, and clicking it scrolls there.
- **Hero.** The Musun Urguu image opens from a rounded card to full width as you scroll, with frosted labels for the project and its award, followed by a row of key figures.
- **About.** The large statement lights up word by word as you scroll. Read more opens the rest of the text in place.
- **Projects.** Two cards. Read more on a card opens a window with the full description, facts and awards; Esc, the close button or a click outside closes it. A Recognition row lists all four award citations.
- **Partners.** Logo tiles for Shunkhlai Holding, APU, GSD and Steppe Arena. They show the company names as text for now; see below to swap in real logos.
- **Contact.** Phone, email, office address with a Google Maps link, and Facebook. There is no enquiry form.
- Visitors who turn on reduced motion get a still page with all content in place.

## Partner logos

Put each logo in `images/partners/` (SVG or PNG on a transparent background works best) and, in `index.html`, replace the matching `<span class="logo-word">…</span>` with `<img src="images/partners/apu.svg" alt="APU">`. Logos show in grey and turn to full colour on hover. Confirm with SD which companies should be listed before publishing: APU and GSD were added at the client's request and do not appear in the public sources.

## Design

- Colours: light porcelain `#F5F6F7` and white surfaces, graphite ink `#15191E`, and Shunkhlai orange `#E8611A` for accents (`#B4470F` when orange is used for text, so it stays readable). All tokens are at the top of `styles.css`.
- Type: Geologica (headings) and Inter (body), both from Google Fonts and both covering Mongolian Cyrillic (Ө, Ү).
- Responsive from 375px up, visible keyboard focus, 44px+ touch targets, and reduced-motion support (the hero image's fade-in is skipped).

## Red version (`red.html`)

This is a redesign of the uploaded "construction_llc_3" draft. It keeps that draft's brand red (#E31E24), roofline logo, Manrope/Inter fonts, Mongolian-first copy with an EN toggle, and side dots. The content is replaced with the verified facts used in `index.html`.

- **Removed (unverified in the draft):**
  - 15+ years, 40+ projects, 250+ engineers, 100%
  - ISO 9001 and "zero incident" claims
  - projects 03/04 and their stock photos
  - partners Skytel, GS25, NTV, DSG and Shunkhlai Energy
  - the "Capital House" address
  - the inquiry form
- **Added:**
  - an Apple-style expanding hero image
  - a statement that lights up word by word
  - project cards with native `<dialog>` details
  - an awards section
  - contact rows instead of a form
- **To confirm:**
  - The logo is a redrawn placeholder. Replace it with the official file.
  - The service bullet points describe typical project-management scope.
  - The APU/GSD partner tiles are unconfirmed.

## Alternative version (`alt/index.html`)

This is a second design direction for the client to compare with `red.html` and the uploaded v4 draft. It was built from scratch with the same verified content.

- **Concept:** the page uses two documents a project manager actually works with.
  - The hero is a Gantt chart of a project's stages. A red bar marks the span SD manages, and the bars draw in once on load.
  - Each project photo carries a drawing title block (project, client, capacity, award), and the footer is the title block of the sheet.
- **Navigation:** each header link has a red track that fills as you read its section. Clicking a link jumps to the section.
- **Type and palette:**
  - IBM Plex Sans Condensed for display and IBM Plex Sans for text (both cover Mongolian Ө/Ү)
  - white, concrete #EEF0ED, graphite #1E2226, steel #5F6B74, signal red #D3222A
  - red only ever means "SD's work" or "you are here"
- **Same open items as above:** APU/GSD partners, the service bullet points, the 2011 vs 2016 dates, and a review of the Mongolian copy. No logo file is used; the "SD" wordmark is typeset.

## VIP 3D version (`vip/index.html`)

A third direction: very little text, lots of white space and a real 3D centrepiece.

- **Hero:** a white architectural presentation model, rendered with Three.js (`vip/three.min.js`, r149, MIT, vendored so it works offline). Scrolling plays the project in four stages:
  1. Study: the site boundary draws itself in red.
  2. Design: a wireframe of the building appears.
  3. Construction: the floors drop into place and a red tower crane climbs with them.
  4. Handover: the crane leaves and the windows light up.
- **Sections:** one-line About with three figures (2016 / 2,600 / 4), three service titles with Read more, two projects with project dialogs, partners, and a large contact block. No form.
- **Fonts:** Cormorant Garamond (display) and Onest (text). Both cover Mongolian Cyrillic.
- **Accessibility:** with reduced motion the finished model is shown as a still. Without WebGL the hero falls back to the Musun Urguu photo. axe reports no violations at 1440px and 390px.
- **Still to confirm:** the same open items as the other versions (logo file, APU/GSD, 2011 vs 2016 dates, Mongolian copy review).

## Clean version (`clean/index.html`)

A fresh start aimed at a timeless, restrained corporate look: Swiss grid, one typeface, real photography, no gimmicks.

- **Type:** Geist only (300/400/500). It renders Mongolian Ө and Ү cleanly.
- **Colour:** white and Stone #F3F4F4, Graphite #1D2024 text, Slate #5E646B secondary text, Rule #DFE1E3 lines, and SD Red #D7191F used only for the logo, the active-section marker and the "our responsibility" line in the stage diagram.
- **Layout:** split hero (headline left, Jardin Residence photo right). Each section has its title on the left and content on the right.
- **Sections:**
  - About, with a short facts table
  - Services, each with Read more
  - The five project stages
  - Two projects, each with facts and Read more
  - Partners
  - Contact
  - No form
- **Motion:** one load sequence in the hero (headline rises, photo opens). Everything else moves only when clicked.
- **Checks:** axe reports no violations at 1440, 1024 and 390px in both MN and EN. Header links land on their sections, and reduced motion is respected.
- **Biggest upgrade still available:** more high-resolution photos from the client. Each photo here is about 1070px wide, and Jardin is used twice.


## Two versions made with the scroll-craft skill

- `drawing-set/index.html`: the page reads like an architect's drawing set. A line elevation of Musun Urguu (traced from the real rendering) draws itself on the cover. In Projects, scrolling moves a red scan line that turns the drawing into the rendering. Planning notes in `drawing-set/BRIEF.md`.
- `owners-side/index.html`: two columns, the owner's side and SD's side. A red divider in the middle fills as you scroll through the five project stages, and at the end it slides away so the page becomes one column: "Нэг баг, таны талд." Planning notes in `owners-side/BRIEF.md`.

Both keep: light theme, header links that jump to sections, MN/EN switch, Read more buttons, partners, no form, verified content only. Open `index.html` directly or serve the folder.
