import { catBySlug } from "@/lib/site";
export default function Thumb({ category, title, tall = false }: { category: string; title: string; tall?: boolean }) {
  const c = catBySlug(category);
  return (
    <div role="img" aria-label={`${title} – ${c?.name ?? "GTA 6"} illustration`}
      className={`relative flex items-end overflow-hidden ${tall ? "h-64 md:h-80" : "h-40"}`}
      style={{ background: `linear-gradient(135deg, ${c?.from ?? "#a855f7"}, ${c?.to ?? "#1e1b4b"})` }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,.5) 0 2px, transparent 2px 6px)" }} />
      <span className="absolute right-4 top-2 text-6xl opacity-40" aria-hidden>{c?.icon}</span>
      <span className="relative m-3 rounded bg-black/60 px-2 py-1 text-xs font-bold uppercase tracking-widest">{c?.name}</span>
    </div>
  );
}
