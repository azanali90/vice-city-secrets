import Link from "next/link";
import { CATEGORIES, SITE } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-black/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl"><span className="text-hot">VICE CITY</span> <span className="text-neon">SECRETS</span></p>
          <p className="mt-2 text-sm text-zinc-400">An independent fan publication about GTA 6. Unofficial and not affiliated with Rockstar Games or Take-Two Interactive.</p>
        </div>
        <div><p className="mb-2 font-bold">Topics</p><ul className="space-y-1 text-sm text-zinc-400">{CATEGORIES.map((c) => <li key={c.slug}><Link className="hover:text-white" href={`/category/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
        <div><p className="mb-2 font-bold">Site</p><ul className="space-y-1 text-sm text-zinc-400">
          {[["about", "About"], ["contact", "Contact"], ["privacy-policy", "Privacy Policy"], ["disclaimer", "Disclaimer"], ["terms", "Terms of Use"]].map(([s, n]) => <li key={s}><Link className="hover:text-white" href={`/${s}`}>{n}</Link></li>)}
        </ul></div>
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} {SITE.name}. Grand Theft Auto and related marks belong to their respective owners.</p>
    </footer>
  );
}
