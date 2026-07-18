# Tandoor & Thali — Restaurant Website

A single-page restaurant website built with **plain HTML, CSS, and vanilla JavaScript** — no
build step, no framework, no dependencies. Open `index.html` in a browser and it works.

## Structure

```
restaurant-website/
├── index.html                 Main page — all sections live here
├── styles/
│   ├── variables.css          Design tokens: colors, type, spacing
│   └── global.css             Resets, buttons, section headers, spice-rail divider
├── components/
│   ├── navbar.css / hero.css / menu.css / restaurant.css
│   ├── reservation.css / contact.css / footer.css
│   └── menu.js                 Renders menu cards + tab switching
├── data/
│   └── menu.js                 Menu items (starters / main course / desserts)
├── js/
│   ├── navbar.js                Sticky navbar, mobile menu, active-link highlight
│   ├── reservation.js           Reservation form validation + confirmation message
│   ├── scrollTop.js              Scroll-to-top button
│   └── main.js                   Footer year, smooth-scroll fallback
└── images/                      Drop your own food/restaurant photos here
```

## Notes

- **Images:** the menu and hero currently use emoji inside circular "katori" frames
  instead of photos, since no real photography was supplied. Drop real photos into
  `images/` and swap the emoji spans in `index.html` / `data/menu.js` for `<img>` tags
  whenever you have them.
- **Menu data:** edit `data/menu.js` to add, remove, or reprice dishes — the grid
  re-renders from that file automatically.
- **Reservation form:** validates on the client only. The submit handler in
  `js/reservation.js` is marked where you'd wire up a real backend or email service.
- **Map:** the contact section embeds a Google Maps iframe pointed at a placeholder
  address — update the `src` URL in `index.html` with your actual location.
- **Colors, fonts, spacing:** all defined once in `styles/variables.css` as CSS custom
  properties, so re-theming the whole site means editing one file.

## Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Uses CSS custom properties,
`aspect-ratio`, and `backdrop-filter` — no polyfills included.
