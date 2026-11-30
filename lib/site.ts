export const SITE = {
  name: "Vice City Secrets",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vicecitysecrets.netlify.app",
  tagline: "Discover Every Secret in GTA 6",
  description: "Your ultimate guide to hidden locations, mysteries, Easter eggs, characters and everything happening in Vice City.",
  email: "contact@your-domain.com", // TODO: replace with your real address
  author: "Vice City Secrets Team",
};
export const CATEGORIES = [
  { slug: "easter-eggs", name: "Easter Eggs", icon: "🥚", from: "#a855f7", to: "#ff2d55", desc: "Hidden details, references and secrets spotted by fans." },
  { slug: "hidden-locations", name: "Hidden Locations", icon: "🗺️", from: "#38bdf8", to: "#a855f7", desc: "Places, regions and landmarks worth exploring in Leonida." },
  { slug: "mysteries", name: "Mysteries", icon: "🕵️", from: "#ff2d55", to: "#1e1b4b", desc: "Open questions, unexplained details and investigations." },
  { slug: "characters", name: "Characters", icon: "🎭", from: "#ec4899", to: "#6366f1", desc: "Who's who in Vice City, based on official material." },
  { slug: "vehicles", name: "Vehicles", icon: "🏎️", from: "#f97316", to: "#a855f7", desc: "Cars, bikes, boats and more." },
  { slug: "gameplay-guides", name: "Gameplay Guides", icon: "🎮", from: "#22d3ee", to: "#6d28d9", desc: "Tips, maps and how-tos." },
  { slug: "news", name: "GTA 6 News", icon: "📰", from: "#ff2d55", to: "#38bdf8", desc: "Verified news and details from official sources." },
] as const;
export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);
