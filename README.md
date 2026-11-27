# Saffron Table (restaurant template)

Static HTML. No build step is needed to preview it: open `index.html`.

```
index.html
pages/            menu, about, gallery, blog, blog-details, contact, reservations, cart, checkout, 404
assets/css/       style.css (our styles), input.css (Tailwind entry)
assets/js/        main.js (AOS start), tailwind-config.js (CDN preview only)
assets/images/    your photos and the favicon
tailwind.config.js, package.json   Tailwind CLI setup
```

## Switch from the Tailwind CDN to the Tailwind CLI

1. `npm install`
2. `npm run build` (or `npm run dev` while editing). This creates `assets/css/tailwind.css`.
3. In every HTML file, delete the two CDN lines (the Tailwind script and `tailwind-config.js`)
   and un-comment `<link rel="stylesheet" href="assets/css/tailwind.css">`
   (use `../assets/css/tailwind.css` inside `pages/`).
4. Optional: load Preline from `node_modules/preline/dist/preline.js` instead of the CDN.

Keep `style.css` linked after `tailwind.css`.

## Where to change things

- Colours: `:root` at the top of `assets/css/style.css`, and `colors` in the Tailwind config.
- Brand name: search for "Saffron Table".
- Credit link: the "WT Genious" link in every footer has `href="#"`.
- Photos: stock photos are hotlinked from Unsplash. Replace each `<img src>` with a file from `assets/images/`.
