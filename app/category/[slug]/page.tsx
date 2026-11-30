import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { sorted } from "@/lib/articles";
import { CATEGORIES, catBySlug } from "@/lib/site";
export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ slug: c.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = catBySlug(params.slug); if (!c) return {};
  return { title: `${c.name} – GTA 6`, description: `${c.desc} Browse GTA 6 ${c.name.toLowerCase()} on Vice City Secrets.`, alternates: { canonical: `/category/${c.slug}` } };
}
export default function Page({ params }: { params: { slug: string } }) {
  const c = catBySlug(params.slug); if (!c) notFound();
  const list = sorted().filter((a) => a.category === c.slug);
  return (<div className="mx-auto max-w-6xl px-4 py-12">
    <h1 className="font-display text-5xl">{c.icon} {c.name}</h1><p className="mt-2 text-zinc-400">{c.desc}</p>
    {list.length ? <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div> : <p className="mt-8 text-zinc-400">New articles coming soon.</p>}
  </div>);
}
