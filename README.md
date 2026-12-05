# BITCO Inc. — Website

Marketing site for **BITCO Inc.**, downhole drilling tools, Bakersfield, California.

Four pages: **Home**, **Products**, **About**, **Contact**. It is fully static, with no database, CMS, accounts, or third-party services.

## Stack

- Next.js 16 (App Router, Turbopack), React 19.3, TypeScript
- Tailwind CSS 4 plus CSS custom properties for design tokens (`src/app/globals.css`)
- Fonts via `next/font`: **Barlow Condensed** (display) and **Inter** (body)
- No animation library. Motion is built from:
  - CSS keyframes and transitions
  - one shared `IntersectionObserver` for scroll reveals (`src/components/RevealObserver.tsx`)
  - a small rAF-based parallax (`src/components/Parallax.tsx`)
  - React `<ViewTransition>` for page transitions

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run check      # all three
```

Node 20.9+ is required; development used Node 24.

## Deploying to Vercel

1. In Vercel: **Add New → Project**, then import `brisnit/bitcosmallsite`.
2. The framework preset is detected as **Next.js**. Keep the default build command (`next build`) and output settings.
3. Optional environment variable: `NEXT_PUBLIC_SITE_URL`. Set it to the production URL, for example `https://www.bitcobits.com`. It is used for canonical URLs, the sitemap, Open Graph tags, and structured data. If it is not set, it defaults to `https://bitcosmallsite.vercel.app`.
4. Deploy. Every push to `main` redeploys.

## Project structure

```
src/
  app/                 routes: / /products /about /contact, plus sitemap, robots, icon, 404
  components/          header, footer, product row, page hero, contact form, motion helpers
  lib/site.ts          verified company facts (phone, email, address) — edit contact details here
  lib/products.ts      product, offering and industry copy — edit product content here
public/
  products/            approved BITCO product renders (trimmed + proportionally scaled only)
  images/              BITCO lineup photo (cropped from the trade show flyer)
  brand/               official BITCO logo (SVG)
  og.jpg               social sharing image
```

## Product imagery rules

The product images are the approved BITCO renders from `brand assets/`. Each was only trimmed to its transparent bounds and scaled proportionally. Geometry, cutters, buttons, threads, and colour are unchanged. Every isolated tool is displayed with `object-fit: contain`, so it is never cropped. Do not replace these with AI-generated or stock substitutes.

The original high-resolution masters (100 MB+) are **not** committed. Re-export from the masters if larger sizes are needed.

## Motion and accessibility

- Timing: hover 150–250 ms, reveals about 700 ms, major transitions 600–1000 ms. Every animation uses one easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`.
- `prefers-reduced-motion: reduce` disables reveals, parallax, page transitions and the background video (its poster frame shows instead). All content is shown immediately.
- The homepage About section has a muted, looping background video (`public/video/threads.mp4`, about 4.6 MB, no audio track, with a navy wash over it). It is decorative (`aria-hidden`), loads only metadata up front, and pauses while off screen.
- Without JavaScript, content is never hidden: reveal styles only apply once `html.js` is set.
- The site includes a skip link, visible focus rings, a keyboard-accessible mobile menu (focus is trapped while it is open, Esc closes it), one `h1` per page, and semantic landmarks.

## Contact form

The contact form contains **no server code**. After validating the fields, it opens a pre-filled email to BITCO in the visitor's own mail app (`mailto:`). The page tells visitors this. Phone and email links sit next to the form.

To deliver form submissions to an inbox server-side:

1. Choose an email provider, such as Resend or Postmark, and add its API key in Vercel as an environment variable. Never commit the key.
2. Add a Route Handler, for example `src/app/api/contact/route.ts`. It should validate the fields and send the email through the provider.
3. In `src/components/ContactForm.tsx`, POST the form data to that route instead of building the `mailto:` link. Keep the phone and email fallback.

## Content sources

- **Current BITCO website** (bitco-steel.vercel.app): address, phone, email, industries, product family descriptions.
- **BITCO, Inc. trade show flyer**: "In business since 1995", size ranges, connections (Reg, I.F., X-Hole), in-house hole openers, repair and re-tipping, and the additional offerings.

## To confirm before launch

- **Email.** The site uses `eranhenderson@gmail.com`, which appears on both the current site and the flyer. Confirm it, or switch to a company address. The flyer also shows `tyrone@bitcobits.com` and the domain `bitcobits.com`.
- **"Since 1995".** This comes from the trade show flyer. Confirm it before launch.
- **Size ranges.** These come from the flyer: PDC 3-3/4"–17-1/2", tricones 1-15/16"–36", drag bits 3-1/2"–22". The old site listed different, demo-labelled ranges.
- **Industries.** Six are listed: Water Well, Oil & Gas, Mining, Construction, Geothermal, and Exploration. HDD appears only as a hole-opener application. Environmental work was left out.
- **Products left out.** The old site's demo catalog listed reverse circulation bits and reamers/backreamers. The flyer does not confirm them, so they are omitted.
- **Business hours.** These are not published anywhere, so the site omits them.
- **Photography.** No real industry or field photos were available, so the Industries section is typographic. Real field, yard, or team photos would strengthen the Home, Industries, and About sections.
- **Logo.** Only a white logo exists, so the site keeps the header and footer dark. A navy logo variant would allow light headers.
