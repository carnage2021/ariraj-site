# Ariraj Consultancy website

Next.js (App Router), React and TypeScript. No database, no API keys, no paid services.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```
Needs Node 20.9 or newer.

## Put it on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project** and import the repository. Leave every setting as it is.
3. Optional: add `NEXT_PUBLIC_SITE_URL` (for example `https://www.arirajconsultancy.com`) so share links and the sitemap use the right domain. Redeploy after adding it.

Or, without GitHub, run `npx vercel` inside this folder.

## Where to change things
| What | Where |
| --- | --- |
| Phone, WhatsApp, email, address, menu | `lib/site.ts` |
| Countries on the flip board | `destinations` in `lib/site.ts` |
| Canada marks, IELTS scores, course lengths | `canadaLevels`, `canadaCourses` in `lib/site.ts` |
| Student videos (section shows once you add one) | `studentVideos` in `lib/site.ts`, files in `public/videos` |
| Colours and sizes | top of `app/globals.css` |
| Images | `assets/images` |

What is left to build is in `PLAN.md`.
