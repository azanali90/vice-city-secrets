import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { sorted } from "@/lib/articles";
export const metadata: Metadata = { title: "All GTA 6 Articles", description: "Browse every Vice City Secrets guide: Easter eggs, hidden locations, characters, vehicles and tips.", alternates: { canonical: "/articles" } };
export default function Page() {
  return (<div className="mx-auto max-w-6xl px-4 py-12">
    <h1 className="font-display text-5xl">All Articles</h1>
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{sorted().map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
  </div>);
}
