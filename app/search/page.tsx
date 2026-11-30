import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";
import { sorted } from "@/lib/articles";
export const metadata: Metadata = { title: "Search", description: "Search Vice City Secrets GTA 6 articles.", robots: { index: false, follow: true }, alternates: { canonical: "/search" } };
export default function Page() {
  const items = sorted().map(({ slug, title, description, category, date, tags }) => ({ slug, title, description, category, date, tags }));
  return (<div className="mx-auto max-w-6xl px-4 py-12">
    <h1 className="mb-4 font-display text-5xl">Search</h1>
    <form action="/search" role="search" className="mb-8 flex max-w-xl gap-2"><input name="q" aria-label="Search articles" placeholder="Search…" className="flex-1 rounded-xl border border-line bg-panel px-4 py-3" /><button className="btn">Search</button></form>
    <Suspense fallback={<p>Loading…</p>}><SearchResults items={items} /></Suspense>
  </div>);
}
