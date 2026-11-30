import Link from "next/link";
import { CATEGORIES, SITE } from "@/lib/site";
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-display text-2xl tracking-wide">
          <span className="text-hot">VICE CITY</span> <span className="text-neon">SECRETS</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm text-zinc-300 lg:flex">
          {CATEGORIES.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="hover:text-white">{c.name}</Link>)}
        </nav>
        <form action="/search" className="hidden md:block" role="search">
          <input name="q" placeholder="Search…" aria-label="Search articles" className="w-40 rounded-lg border border-line bg-panel px-3 py-1.5 text-sm outline-none focus:border-neon" />
        </form>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-lg border border-line px-3 py-1.5 text-sm">Menu ☰</summary>
          <div className="absolute right-0 mt-2 w-60 rounded-xl border border-line bg-panel p-3 shadow-xl">
            <form action="/search" role="search" className="mb-2"><input name="q" placeholder="Search…" aria-label="Search articles" className="w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm" /></form>
            <Link href="/articles" className="block rounded px-2 py-2 hover:bg-line">All Articles</Link>
            {CATEGORIES.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="block rounded px-2 py-2 hover:bg-line">{c.icon} {c.name}</Link>)}
          </div>
        </details>
      </div>
      <p className="bg-line/60 py-1 text-center text-[11px] text-zinc-400">Unofficial fan site · Not affiliated with Rockstar Games or Take-Two · {SITE.name}</p>
    </header>
  );
}
