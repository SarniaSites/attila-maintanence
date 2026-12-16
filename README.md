# Attila Maintenance — website

First-draft site for Attila Maintenance (property maintenance and repairs, Guernsey). Plain HTML, Tailwind CSS 3 (compiled and committed) and a small vanilla JS file. No frameworks, no CDNs, all paths relative.

Draft: https://sarniasites.github.io/attila-maintanence/ · Client preview: https://sarniasites.com/attila-maintanence

```
index.html            the one-page site (hero, services explorer, recent work, how a job works, reviews, quote form)
thanks.html           shown after the form is sent
404.html              page-not-found
assets/css/styles.css compiled Tailwind (do not edit; rebuild from src/input.css)
assets/js/main.js     menu, hero entrance, services explorer, herringbone reveal, photo strip + lightbox, form checks
assets/fonts/         League Spartan + Albert Sans (woff2) and their OFL licences
images/brand/mark.svg logo mark, redrawn as a clean SVG from the Facebook logo card
images/work/          work photos, name.webp (1600px) + name-sm.webp (800px)
images/               favicons, og-image.jpg (1200x630), site.webmanifest
src/input.css         Tailwind source + site styles
tailwind.config.js    brand colours (named by role) and fonts
sitemap.xml, robots.txt
_fb-pack/             the Facebook pack this was built from (not published)
_shots/               desktop + mobile screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| brand / action | `#0D4EA3` | Deep blue of the "ATTILA" lettering. Call and quote buttons, links, active service |
| brand bright | `#1673E6` | Top of the blue gradient on the logo card (logo mark only) |
| sky | `#63A3F2` | Light blue of the profile picture. The intro band, step numbers, hero line, focus rings |
| ink | `#16212E` | Text and dark sections (logo's hammer grey pushed toward blue) |
| plaster | `#F5F3EE` / `#EAE6DE` | Backgrounds, from the painted walls in the photos |
| oak | `#B07A45` / `#D9B68C` | Thin lines and the parquet motif, from the herringbone floors |

Fonts: **League Spartan** 700/800 (display; closest open face to the logo's heavy geometric capitals) and **Albert Sans** variable (body). Both OFL, self-hosted.

Logo: the Facebook logo is a contact card image, so the mark (A with hammer crossbar, roof, window and wrench) was **redrawn as SVG** in `images/brand/mark.svg`. The favicon is the profile picture's blue "A". The site uses the logo's spelling "Attila Maintenance"; the Facebook page name is spelled "Maintanence" (kept as `alternateName` in the JSON-LD). Check which the client wants.

## Editing

- **Text:** edit `index.html` (and `thanks.html`, `404.html`).
- **Colours / fonts:** `tailwind.config.js`, then `npm install && npm run build`.
- **Services explorer:** each service is a `button.svc-tab` plus the `div.svc-desc` after it. `data-img` names the photo in `images/work/` (without `.webp`) and `data-alt` is its caption.
- **Adding a work photo:** save `name.webp` (~1600px) and `name-sm.webp` (~800px) in `images/work/`, then copy a `<figure>` in the `.strip` block in `index.html`, set the `src`, `alt`, caption and the next `data-lb` number.
- **Herringbone reveal:** the dining-room photo under "Recent work" is covered by drawn parquet blocks that clear as it scrolls into view (`main.js`, "Herringbone reveal"). Swap the `<img>` inside `.laid` to change the photo.
- **Hours:** none were in the pack, so none are shown. Add them to the contact section if Attila wants them listed.

## Going live — checklist

- [ ] Replace the three placeholder review cards with real reviews (first name + initial), or remove the section
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, `_next`
- [ ] Switch the form from the team's email to the client's (atimajoros@live.com?) and activate FormSubmit
- [ ] Confirm phone numbers (mobile 07781 427256, landline 01481 740188 from the logo card) and email; confirm the spelling of the business name
- [ ] Get the client to sign off the services wording. Assumptions: the four services (flooring, painting and decorating, doors and repairs, general maintenance) are read from the logo line "Property maintenance & repairs" and the photos; the three "how a job works" steps are generic and need checking; "homes across Guernsey" is inferred from the logo's "Guernsey"
- [ ] Left out: nothing dated; the page had one image-only post, no reviews, no hours, no address and no prices
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
