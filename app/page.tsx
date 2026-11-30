import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import Thumb from "@/components/Thumb";
import Newsletter from "@/components/Newsletter";
import { sorted, articles, fmtDate, readingTime } from "@/lib/articles";
import { CATEGORIES, SITE } from "@/lib/site";
export default function Home() {
  const all = sorted(), featured = all[0], latest = all.slice(1, 7), trending = articles.filter((a) => a.trending);
  const jsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, potentialAction: { "@type": "SearchAction", target: `${SITE.url}/search?q={q}`, "query-input": "required name=q" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-16 text-center md:pt-24">
        <p className="rise text-sm font-bold uppercase tracking-[.3em] text-ice">Unofficial GTA 6 fan publication</p>
        <h1 className="rise glow mt-4 font-display text-5xl leading-none md:text-7xl">Discover Every <span className="bg-gradient-to-r from-neon to-hot bg-clip-text text-transparent">Secret</span> in GTA 6</h1>
        <p className="rise mx-auto mt-5 max-w-2xl text-lg text-zinc-300">{SITE.description}</p>
        <form action="/search" role="search" className="rise mx-auto mt-8 flex max-w-xl gap-2">
          <input name="q" placeholder="Search Easter eggs, map, vehicles…" aria-label="Search articles" className="flex-1 rounded-xl border border-line bg-panel px-4 py-3 outline-none focus:border-neon" />
          <button className="btn">Search</button>
        </form>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="feat">
        <h2 id="feat" className="mb-4 font-display text-3xl">Featured</h2>
        <Link href={`/articles/${featured.slug}`} className="card grid overflow-hidden md:grid-cols-2">
          <Thumb category={featured.category} title={featured.title} tall />
          <div className="flex flex-col justify-center p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-hot">Featured guide</p>
            <h3 className="mt-2 text-3xl font-extrabold">{featured.title}</h3>
            <p className="mt-3 text-zinc-400">{featured.description}</p>
            <p className="mt-4 text-sm text-zinc-500">{fmtDate(featured.date)} · {readingTime(featured)} min read</p>
          </div>
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="cats">
        <h2 id="cats" className="mb-4 font-display text-3xl">Categories</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="card p-4">
              <span className="text-3xl" aria-hidden>{c.icon}</span>
              <p className="mt-2 font-bold">{c.name}</p>
              <p className="text-xs text-zinc-500">{articles.filter((a) => a.category === c.slug).length} articles</p>
            </Link>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="latest">
        <div className="mb-4 flex items-end justify-between"><h2 id="latest" className="font-display text-3xl">Latest GTA 6 Discoveries</h2><Link href="/articles" className="text-sm text-ice">View all →</Link></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{latest.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="trend">
        <h2 id="trend" className="mb-4 font-display text-3xl">🔥 Trending Guides</h2>
        <ol className="grid gap-3 md:grid-cols-3">
          {trending.map((a, i) => (
            <li key={a.slug}><Link href={`/articles/${a.slug}`} className="card flex items-center gap-4 p-4">
              <span className="font-display text-4xl text-hot">{i + 1}</span><span className="font-semibold">{a.title}</span></Link></li>))}
        </ol>
      </section>

      <div className="px-4 py-10"><Newsletter /></div>
    </>
  );
}
