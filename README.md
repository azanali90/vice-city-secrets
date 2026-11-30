# Vice City Secrets (unofficial GTA 6 fan site)
Next.js 14 · TypeScript · Tailwind · fully static · no database · no paid APIs.

## Run locally
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start   # production check

## Configure
1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real domain (used for canonicals, sitemap, JSON-LD).
2. Edit `lib/site.ts` (contact email, name) and `lib/pages.ts` (About/Privacy/etc).

## Add an article
Open `lib/articles.ts`, copy an object in the `articles` array, change slug/title/description/category/date/tags/sections. Each section has a heading `h`, paragraphs `p`, and a `status` label (confirmed, rumour, theory, tips). The page, URL, TOC, related links, search, category listing and sitemap update automatically. Only mark "confirmed" what Rockstar has officially shown.

## Deploy on Netlify
1. Push this folder to GitHub.
2. Netlify → Add new site → Import from Git → pick repo. Build command `npm run build` (detected automatically, `netlify.toml` included).
3. Site settings → Environment variables → add `NEXT_PUBLIC_SITE_URL` = your Netlify/custom URL, then redeploy.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.
Vercel works the same way (import repo, deploy).

## Newsletter
UI only. Connect Buttondown, MailerLite or Netlify Forms in `components/Newsletter.tsx`.
