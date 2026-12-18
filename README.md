# Bass River Blooms

A one-page site for Bass River Blooms, a flower truck on Cape Cod. Dolly’s route, the buckets, and a way to ask for a pop-up, set in a garden palette of moss, cream, bloom, and lavender.

## What you can do

- Land on the truck: a full-bleed introduction and a strip of van, bouquet, ranunculus, and tulip photographs.
- See where Dolly stops next, and leave an address if you want the truck on your street.
- Join “Stay in the know.” The note stays on the page.
- Read how a stop works, then look through what is in the buckets.
- Book a pop-up or send a hello from the contact section.

The contact form and the newsletter do not send email. They confirm on the page so the layout can be reviewed without a backend.

## Stack

Static HTML, Tailwind CSS 4, and a small script for the menu, the forms, and the gallery. Fonts and color tokens live in `src/input.css`. The page links the built file, `assets/css/styles.css`, so it opens before any command is run.

## Run

Open `index.html` in a browser.

```bash
npm install
npm run build
```

`npm run dev` rebuilds the stylesheet whenever `src/input.css` or the markup changes.

## Layout

```
index.html              the page
src/input.css           Tailwind source: color, type, motion
assets/css/styles.css   built stylesheet
assets/js/main.js       menu, forms, gallery
assets/images/          photography
```

## Notes

Photography is part of the page design. Routes, dates, and flower lists are written for this recreation of the truck’s season, not a live inventory.
