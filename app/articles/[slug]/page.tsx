import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, bySlug, fmtDate, readingTime, related, slugify } from "@/lib/articles";
import { catBySlug, SITE } from "@/lib/site";
import Thumb from "@/components/Thumb";
import ArticleCard from "@/components/ArticleCard";
import ShareButtons from "@/components/ShareButtons";
import StatusBadge from "@/components/StatusBadge";
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = bySlug(params.slug); if (!a) return {};
  const url = `/articles/${a.slug}`;
  return { title: a.title, description: a.description, alternates: { canonical: url },
    openGraph: { type: "article", title: a.title, description: a.description, url, publishedTime: a.date, authors: [a.author ?? SITE.author] },
    twitter: { card: "summary_large_image", title: a.title, description: a.description } };
}
export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = bySlug(params.slug); if (!a) notFound();
  const cat = catBySlug(a.category), url = `${SITE.url}/articles/${a.slug}`;
  const ld = [{
    "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, datePublished: a.date, dateModified: a.date,
    author: { "@type": "Organization", name: a.author ?? SITE.author }, publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: url, articleSection: cat?.name,
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: cat?.name, item: `${SITE.url}/category/${a.category}` },
      { "@type": "ListItem", position: 3, name: a.title, item: url }] }];
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-zinc-400">
        <Link href="/" className="hover:text-white">Home</Link> / <Link href={`/category/${a.category}`} className="hover:text-white">{cat?.name}</Link> / <span className="text-zinc-300">{a.title}</span>
      </nav>
      <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{a.title}</h1>
      <p className="mt-3 text-lg text-zinc-400">{a.description}</p>
      <p className="mt-4 text-sm text-zinc-500">By {a.author ?? SITE.author} · <time dateTime={a.date}>{fmtDate(a.date)}</time> · {readingTime(a)} min read</p>
      <div className="my-6 overflow-hidden rounded-2xl"><Thumb category={a.category} title={a.title} tall /></div>
      <p className="mb-6 rounded-xl border border-line bg-panel p-4 text-sm text-zinc-400">Unofficial fan article. Not affiliated with Rockstar Games or Take-Two. Sections are labelled Confirmed, Rumour, Fan Theory or Tips.</p>
      <nav aria-label="Table of contents" className="card mb-8 p-5 hover:!transform-none">
        <p className="mb-2 font-bold">Table of contents</p>
        <ol className="list-decimal space-y-1 pl-5 text-ice">{a.sections.map((s) => <li key={s.h}><a href={`#${slugify(s.h)}`} className="hover:underline">{s.h}</a></li>)}</ol>
      </nav>
      <div className="prose-vc">
        {a.sections.map((s) => (
          <section key={s.h}>
            <h2 id={slugify(s.h)}>{s.h}</h2>
            {s.status && <StatusBadge s={s.status} />}
            {s.p.map((t, i) => <p key={i}>{t}</p>)}
          </section>))}
      </div>
      <div className="mt-10 border-t border-line pt-6"><ShareButtons url={url} title={a.title} /></div>
      <section className="mt-12" aria-labelledby="rel">
        <h2 id="rel" className="mb-4 font-display text-3xl">Related articles</h2>
        <div className="grid gap-6 sm:grid-cols-2">{related(a, 2).map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
      </section>
    </article>
  );
}
