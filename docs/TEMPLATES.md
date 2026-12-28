# Customising the demo sites for a client

The three demo sites double as templates. Each has one config file with all its text, prices, hours, people, colours and photos. You should not need to open a component for a normal job.

| Site | Config | Photos and icon | Styles |
| --- | --- | --- | --- |
| Dental clinic | `src/sites/dental/config.ts` | `public/demos/dental/` | `src/sites/dental/style.css` |
| Gym | `src/sites/gym/config.ts` | `public/demos/gym/` | `src/sites/gym/style.css` |
| Restaurant | `src/sites/restaurant/config.ts` | `public/demos/restaurant/` | `src/sites/restaurant/style.css` |

Do client work in a copy of this repository, not here, so the public demos stay as they are.

## The 30-minute version

1. Run `npm ci`, then `npm run dev`, and open `http://localhost:3000/demos/dental/` (or `gym`, `restaurant`). The page updates as you save.
2. In `config.ts`, change `name`, `meta`, `contact`, `social` and `hours`.
3. Change the prices and lists: treatments, plans and classes, or dishes.
4. Change `colors`. Every colour on the page comes from these.
5. Replace the photos (below), the logo and `icon.svg`.
6. Connect bookings to the business (below). The build refuses to finish without this.
7. Set `demo: false` and run `npm run build:client -- dental`.
8. Upload `dist-client/dental/` to the client's hosting.

TypeScript checks your edits. If you misspell a field, or a treatment names a doctor who does not exist, `npx tsc -b` or `npm test` says so. Some tests describe the demo content, so expect to adjust those.

> Test the whole booking path yourself before a client goes live: submit one of each kind, check that it arrives, then break the endpoint and check that the visitor sees the error. The public demos never use this path.

## What `demo` changes

| | `demo: true` | `demo: false` |
| --- | --- | --- |
| Search engines | `noindex` | Indexed, with title and description for sharing |
| "Fictional business" strip, credit and hire link | Shown | Gone |
| Phone, WhatsApp, map and social links | Explain themselves | Work |
| Bookings and orders | Stay in the browser | Posted to `endpoint` |
| Taken slots and class places | Partly made up | Every slot inside opening hours is offered |
| Order progress | Moves on a timer | Stays at "Order received" |

## Common fields

- `hours`: seven entries, Sunday first. `null` is closed. A lunch break is two sittings: `[["09:30", "13:30"], ["16:30", "20:30"]]`. The opening hours table, "open now" and the bookable slots all follow from this.
- `logo`: leave it empty for the drawn logo beside the name, or set an image path such as `"img/logo.svg"`.
- `colors`: keep dark text on light and light text on dark. Aim for a contrast of 4.5 to 1.
- `meta.url`: the live address. Adds the canonical link.
- `ids`: short and unique, and used to link things. Change one, change it everywhere it is mentioned.

### Photos

Every photo is `photo("name", "description", width, height, "position")` and needs two files in `public/demos/<site>/img/`: `name.webp` (about 1600 px on the long side) and `name-s.webp` (about 800 px). Give the real pixel size of the larger file so the page does not jump while loading. The description is for people who cannot see the photo. The optional position steers the crop, such as `"50% 20%"`.

[Squoosh](https://squoosh.app) makes both files at WebP quality 75 or so. Demo photo sources are in `public/demos/credits.txt`. Ask the client for their own photos of people and rooms: showing a stock model as "our doctor" on a real site is misleading.

## Dental clinic

- `treatments`: name, starting fee, minutes, steps, aftercare, and `doctors`, the ids of who does it.
- `doctors`: `days` are the days they work, 0 for Sunday. Booking offers only those days.
- `concerns`: the symptom finder. Each entry points at treatments.
- `compare`: the before and after drawings. Real patient photos need written consent, and advertising rules for dentists apply in India. Ask the clinic to check.
- The street map is a drawing in `art.tsx`. Replace it with an embedded map if the client wants one.

## Gym

- `classes` describe a class once. `timetable` rows are `[day, time, class id]`.
- `plans` have one monthly price. `terms` holds the discount and length for quarterly and annual, so prices are calculated.
- `joining`: the fee, and the term that waives it.
- `goals`: the weekly split, coach and plan suggested for each goal.
- `bmi.bands` uses the cut-offs commonly used for Indian adults. Keep the note that it is not medical advice.

## Restaurant

- `dishes`: `cat` matches an id in `cats`. `diet` sets the green or brown symbol. Set `jain` and `glutenFree` only when the kitchen confirms it.
- `order`: packing, delivery fee, free delivery limit, minimum, GST rate and PIN codes served. Ask the client's accountant for the right GST rate.
- `room`: areas and the largest party. `signatures` picks the dishes near the top.

## Connect a backend

When `demo` is false, each finished booking is sent as a JSON `POST` to `endpoint`. The visitor sees the confirmation only if the reply is a success. Otherwise they are asked to try again or call.

```json
{ "kind": "appointment", "ref": "IDS-4K2ZQ", "treatment": "clean", "doctor": "meera", "date": "2027-01-12", "time": "10:30", "name": "...", "phone": "...", "note": "..." }
```

`kind` is `appointment`, `trial`, `membership`, `order` or `table`. The code is `useSend` in `src/sites/shared/ui.tsx`.

**Simplest: a form service.** Services such as Formspree or Getform accept JSON and email each booking to the client. Paste the form's address into `endpoint`. Someone still has to check the diary, so change the confirmation text from "See you on Tuesday" to "We will confirm on WhatsApp".

**A real diary.** Use a small server or serverless function with a database (Supabase, Firebase, Cloudflare Workers and D1, or your own FastAPI). Then:

1. Load the taken times for the chosen day and pass them as `taken` to `slotsFor` in `src/sites/shared/util.ts`. The dental site does it in `freeSlots`, the restaurant in `tableSlots`, and the gym in `sessions`.
2. On the server, check again that the slot is free and add a unique rule on doctor, date and time. Two people can press the button in the same second.
3. Check everything again on the server: phone, date, prices. For orders, recalculate the total from your own menu. Never trust the total sent by the browser.
4. Rate-limit the endpoint and allow only the client's domain. An open endpoint attracts spam.
5. Keep keys on the server. Anything in this code can be read by any visitor.

**Payments.** Create the order on the server with Razorpay, Cashfree or similar, open their checkout, and mark it paid only after the server verifies the payment signature.

**Privacy.** Real names, phone numbers and health notes are personal data under India's Digital Personal Data Protection Act. Collect less, say why, add a privacy page, restrict who can read it, and delete what is no longer needed. This is a starting point, not legal advice.

## How the pieces fit

- `demos/<site>/index.html` is the page shell. `src/sites/<site>/main.tsx` starts it.
- `src/sites/shared/` holds dates, slots, forms, dialogs and photos, used by all three.
- `scripts/demo-page.mjs` writes the finished HTML into the page, so it is readable before any script runs. For that reason, never use the current date or saved data in the first render. Use `useNow` and `useStored`.
- The fonts in `src/sites/<site>/fonts/` contain only Latin letters, ₹ and, for the restaurant, Hindi. Other scripts need the full font.
