# Garage Barber — garagebarber.ca

Men-only barbershop in Barrie, Ontario (144 Dean Ave), run by Omer
(6 years' experience) out of a home garage, with house calls across
Barrie & area (+$10 travel fee).

Next.js 16 + Tailwind v4. Business facts live in `lib/site.ts` — edit
there only. SEO/GEO: full BarberShop JSON-LD + FAQ schema in
`lib/seo.ts`, `app/robots.ts` explicitly allows AI crawlers,
`public/llms.txt` carries the plain-text facts for answer engines.

## Still to add
- Omer's phone/WhatsApp (`site.phone` in `lib/site.ts`)
- Real shop photos (swap URLs in `lib/images.ts`)
