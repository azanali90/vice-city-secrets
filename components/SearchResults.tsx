"use client";
import { useSearchParams } from "next/navigation";
import ArticleCard from "./ArticleCard";
type Item = { slug: string; title: string; description: string; category: string; date: string; tags: string[] };
export default function SearchResults({ items }: { items: Item[] }) {
  const q = (useSearchParams().get("q") ?? "").trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  const hits = words.length ? items.filter((i) => { const hay = `${i.title} ${i.description} ${i.tags.join(" ")} ${i.category}`.toLowerCase(); return words.every((w) => hay.includes(w)); }) : items;
  return (
    <>
      <p className="mb-6 text-zinc-400">{q ? `${hits.length} result${hits.length === 1 ? "" : "s"} for “${q}”` : "All articles"}</p>
      {hits.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{hits.map((h) => <ArticleCard key={h.slug} a={h} />)}</div> : <p>No matches. Try “easter eggs”, “map” or “vehicles”.</p>}
    </>
  );
}
