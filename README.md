# Pinus Hotel website

The site for Pinus Hotel, Daman, Nepal: https://pinushotel.com.np

Built with Next.js and exported as plain files. Netlify serves them from its CDN, so there is no server to go down.

## Run it

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # writes the finished site to out/
npm run preview   # serves out/ locally
```

Use Node 22.

## Change things

| What | Where |
| --- | --- |
| Phone, email, address, map pin, Google rating | `lib/site.ts` |
| Rooms, prices, room photos | `lib/rooms.ts` |
| Home page sections | `components/home/` |
| Information pages | `app/rooms`, `app/restaurant`, `app/conference-hall`, `app/things-to-do-in-daman`, `app/how-to-reach-daman` |
| Colours and layout | `app/globals.css`, `app/pages.css` |

## Photos

Finished photos live in `photos/web`. To change one, replace the file (keep its name) and run:

```bash
npm run images
```

This makes AVIF and WebP files in several sizes in `public/img` and a small preview for slow connections. Commit the changed files.
The untouched camera originals are in `photos/originals`. They are not published with the site.

## Google Analytics

The measurement ID comes from `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env`, or from the same variable in Netlify.

Events sent: `whatsapp_click`, `call_click`, `email_click`, `directions_click`, `book_click`, `view_room`, `choose_room`, `choose_dates`, `wipe_glass`, `forest_sound`.
In Google Analytics, open Admin, then Key events, and mark `whatsapp_click` and `call_click`. Those are your booking requests.

## Slow or lost connections

- All text, prices and contact links are in the HTML, so they show before any script or photo.
- Phones download smaller photos. Photos further down load only when needed.
- `public/sw.js` keeps visited pages and photos on the device. With no signal, visitors see their last copy or `public/offline.html` with the phone number.

If you ever change how `sw.js` stores files, raise `VERSION` at the top of it.

## Publishing

Netlify reads `netlify.toml`: build command `npm run build`, publish folder `out`. Every push to `main` goes live. Every pull request gets its own preview link.
