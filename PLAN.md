# Ariraj Consultancy: website plan

Read this first when you continue the project, or give it to your coding assistant along with the folder.

## Status
| Page | URL | Status |
| --- | --- | --- |
| Home | `/` | Done |
| About, with contact and map | `/about` | Done |
| Study in Canada | `/study-in-canada` | Done, facts need client sign-off |
| 404, sitemap, robots, share image, favicon | | Done |

## Pages left to build
Old URLs are listed so each one can be redirected.

### Phase 1: the pages that bring enquiries
| Page | New URL | Old URL | What goes on it |
| --- | --- | --- | --- |
| Contact and enquiry | `/contact` | `contactus.php`, `enquiryus.php` | Boarding-pass form (reuse `EnquiryPass`), map, both emails, office hours |
| Coaching | `/coaching` | Coaching menu | IELTS, PTE, TOEFL, UKVI, CAF, Spoken English: who each is for, batch times, format |
| Student visa | `/student-visa` | none | What it covers, the six steps, country links |
| Visitor visa | `/visitor-visa` | `visit-in-*.php` | One page with a country switch |
| Immigration and PR | `/immigration` | `*-immigration.php` | One page with a country switch |
| Passport service | `/passport-service` | none | New passport, renewal, documents |

### Phase 2: study-abroad country pages
Copy `app/study-in-canada/page.tsx`. Each country keeps the structure but gets its own scene.

| Page | New URL | Old URL | Hero landmark (already rendered) |
| --- | --- | --- | --- |
| Australia | `/study-in-australia` | `study-in-australia.php` | `opera-house.webp` |
| UK | `/study-in-uk` | `study-in-uk.php` | `big-ben.webp` |
| USA | `/study-in-usa` | `study-in-usa.php` | `golden-gate.webp` |
| New Zealand | `/study-in-new-zealand` | `study-in-newzealand.php` | `sky-tower.webp` |
| Europe | `/study-in-europe` | `study-in-europe.php` | `eiffel-tower.webp` |

After adding a page, set `page` for that country in `lib/site.ts` so the Home board links to it, and add the URL to `app/sitemap.ts`.

### Phase 3: trust and growth
- Student stories with real videos, and written permission from each student
- Gallery, from `gallery.php`, with passport and visa details removed
- Partners page, from the Partners menu
- Privacy policy: needed, because the enquiry form asks for a name and phone number
- Blog or guides for local search, such as "IELTS coaching in Alkapuri"

### Phase 4: tools
- Save enquiries to a sheet, CRM or email as well as WhatsApp
- Online booking for a counselling slot
- Analytics and Google Search Console

## Before launch
- [ ] Client confirms the Canada marks, IELTS scores and years. They come from the old site and may be out of date.
- [ ] Client confirms the numbers: calls +91 86719 69686, WhatsApp +91 99795 49958
- [ ] Original logo file (SVG or large PNG). The current one is a low-resolution copy from the old site.
- [ ] Map pin on `/about` opens the right office
- [ ] Office hours and real social media links
- [ ] Student videos added in `lib/site.ts`
- [ ] Redirects from the old `.php` URLs in `next.config.ts`
- [ ] `NEXT_PUBLIC_SITE_URL` set in Vercel and the domain connected

Left out on purpose: old rankings about Canada, and the "authorized immigration officers" and "experienced lawyers" lines. Add them back only with proof.

Example redirect for `next.config.ts`:
```ts
async redirects() {
  return [{ source: '/study-in-canada.php', destination: '/study-in-canada', permanent: true }];
}
```

## Design rules
- **Idea:** every page is a flight. Sky, one big plane, and landmarks as blue, white and orange 3D models.
- **Colours:** navy `#071f52`, blue `#0b5fd0`, sky `#cfe8ff`, orange `#ff6414`. Orange buttons use navy text so they stay readable.
- **Type:** Anek Latin, wide and bold for headings. B612 Mono, the Airbus cockpit font, only for codes and numbers.
- **One screen per section:** give a section the class `screen` and use `rem` for sizes. On desktop, `rem` follows window width and height, so sections fit both laptops and full HD.
- **One main action:** Enquire now, which leads to WhatsApp.
- **One signature moment per page:** flip board (Home), rotating planet (About), IELTS dial (Canada). Give each new page its own.
- **No invented numbers or reviews.**

## How the motion works
`components/ScrollMotion.tsx` writes `--p` (0 to 1) on any element with `data-p`, and CSS uses it.

| `data-p` | Use |
| --- | --- |
| `in` | Reveal as it enters. `data-span` sets how long it takes. |
| `out` | Hero parting as you scroll away |
| `through` | Slow movement the whole time it is on screen |
| `pin` | Progress through a tall section with a sticky child |

People who turn on Reduce Motion see everything finished and still.

## Files
```
app/            pages, global CSS, sitemap, icons
components/     header, footer, board, route, form, dial, scroll engine
lib/site.ts     all contact details and content lists
assets/         images and fonts (font licences included)
public/         files used by direct URL
```
