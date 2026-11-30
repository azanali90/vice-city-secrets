import Link from "next/link";
import Thumb from "./Thumb";
import { Article, fmtDate, readingTime } from "@/lib/articles";
export default function ArticleCard({ a }: { a: Pick<Article, "slug" | "title" | "description" | "category" | "date"> & Partial<Article> }) {
  const mins = a.sections ? readingTime(a as Article) : null;
  return (
    <Link href={`/articles/${a.slug}`} className="card block overflow-hidden">
      <Thumb category={a.category} title={a.title} />
      <div className="p-4">
        <h3 className="text-lg font-bold leading-snug text-white">{a.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-zinc-400">{a.description}</p>
        <p className="mt-3 text-xs text-zinc-500">{fmtDate(a.date)}{mins ? ` · ${mins} min read` : ""}</p>
      </div>
    </Link>
  );
}
