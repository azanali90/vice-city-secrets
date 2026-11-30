export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links = [["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`], ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`], ["Reddit", `https://www.reddit.com/submit?url=${u}&title=${t}`], ["WhatsApp", `https://wa.me/?text=${t}%20${u}`]];
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this article">
      <span className="text-sm text-zinc-400">Share:</span>
      {links.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line px-3 py-1 text-sm hover:border-neon">{n}</a>)}
    </div>
  );
}
