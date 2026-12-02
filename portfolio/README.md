# rafatazad.com: portfolio site

A static Next.js site (App Router, `output: "export"`). `npm run build` produces plain HTML in `out/`, which any static host can serve.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the site to ./out
npm run preview    # serves ./out locally
```

Requires Node 18.18 or newer.

## Before you launch: things only you can fill in

Nothing below was invented; each item is either blank or needs your confirmation.

1. **`src/lib/site.ts`**
   - Add your LinkedIn, GitHub, Scholar and Instagram URLs. Empty ones are hidden.
   - `email` is set to `hello@rafatazad.com`. Make sure it exists (email forwarding in Spaceship) or change it.
2. **`src/lib/data.ts`**
   - Add the exact titles of your two publications (`title` fields are commented out; the page shows the DOI until you add them).
   - Add dates to each role (`period`) and check the order. Dates weren't provided, so none are shown.
3. **Confirm these claims** (all came from your own notes, but they will be public):
   - Employee of the Quarter, Q2 and Q3 of 2026-27.
   - T-Lite runs "at a fraction of the infrastructure cost" of the legacy platform.
   - T-Lite is "onboarding clients", and the stack (Flask, PostgreSQL, React, Solana, Google Cloud).
   - The forecasting details (28-day threshold, LightGBM, the public datasets).
   - Ron Orp AG and WCG are named. Other client names were left out on purpose.
4. **Employer and confidentiality.** Check that Powerledger is fine with the T-Lite and forecasting descriptions being public.
5. **Unpublished research.** No results, supervisor names, co-authors or target journals are on the site. Add them only when you're comfortable.
6. **Life page.** It mentions a home-catering side project "with my wife" and your Dhaka base. Edit `src/app/life/page.tsx` if you want less.
7. **Contact form.** Without a form service the form opens the visitor's email app. For a real form, create a free Formspree (or similar) endpoint and build with `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxx npm run build`.

## Where to edit things

| What | Where |
| --- | --- |
| Name, email, links, navigation | `src/lib/site.ts` |
| Career, education, skills, projects, publications, "Now" chips | `src/lib/data.ts` |
| Blog posts | `content/posts/*.md` (front matter: `title`, `date`, `summary`, optional `tags`, `draft: true`) |
| Page layouts | `src/app/*/page.tsx` |
| Colours and themes | top of `src/app/globals.css` |

Adding a project to `projects` in `data.ts` automatically adds it to the Projects page, the home page (if `featured`), the search index, and the skill explorer on the About page (through its `tags`).

## Features

- **Five colour themes, each in light and dark** (Caution, Ocean, Forest, Red, Violet), plus "system" mode. The choice is saved in the browser and applied before first paint, so there's no flash. All text/background pairs meet WCAG AA contrast (checked).
- **Search** across pages, projects, research and posts. Press `/` or `Ctrl/⌘ + K`.
- **Career timeline** (expandable) and **skill explorer** (click a skill to see where it was used).
- **Adversarial-robustness demo** on the Research page: an honest toy (linear model, exact worst-case perturbation) with an accuracy-vs-ε curve.
- **Football corner**: a five-penalty game with a per-device best score.
- **Markdown blog**, sitemap, robots.txt, Open Graph tags, Person structured data.
- Keyboard accessible, respects `prefers-reduced-motion`, no external fonts or scripts.

## Deploy

Any of these works; all give free HTTPS.

- **Cloudflare Pages / Netlify / Vercel**: connect the Git repo. Build command `npm run build`, output directory `out`.
- **GitHub Pages**: publish the contents of `out/`.

Then add the DNS records your host gives you under Nameservers & DNS in Spaceship (an A/ALIAS record for `rafatazad.com`, a CNAME for `www`), and redirect one to the other.

Remember the DNSSEC note: if you move nameservers away from Spaceship, disable DNSSEC first or update the DS record.

## Ideas for later

- Guestbook or comments via Giscus (needs a public GitHub repo with Discussions)
- RSS feed for the blog
- An interactive solar-forecast demo using public data
- A "Reading / talks / teaching" page
- Open Graph preview image
- Analytics (Plausible or Cloudflare Web Analytics)
