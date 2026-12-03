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

- **One page, scroll navigation.** Menu links jump smoothly to their section on the same page (About, Services, Projects, Contact), and the link for the section on screen is highlighted. Links like `index.html#projects` open straight at that section.
- **Scroll effects.** Three effects run while scrolling:
  - The hero image opens from a rounded card to full screen, then its caption fades in.
  - The large About statement lights up word by word.
  - Project photos ease in with a slight zoom, and sections rise into place.
  All of this is skipped for visitors who turn on reduced motion in their system settings.
- **Read more.** About and each project have a Read more button that opens extra detail in place (project facts and awards). Without JavaScript everything is shown open.

## Design

- Colours: steel charcoal `#1C2228` with Shunkhlai group orange (`#F06A2B` for marks, `#C2410C` for buttons so white text stays readable). All tokens are at the top of `styles.css`.
- Type: Unbounded (headings) and Golos Text (body), both from Google Fonts and both covering Mongolian Cyrillic (Ө, Ү).
- Responsive from 375px up, visible keyboard focus, 44px+ touch targets, and reduced-motion support (the hero image's fade-in is skipped).
