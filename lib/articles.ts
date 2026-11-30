// ADD NEW ARTICLES HERE. Copy any object below, change the fields, save. Done.
// status: "confirmed" (official Rockstar material) | "rumour" | "theory" | "tips"
export type Status = "confirmed" | "rumour" | "theory" | "tips";
export type Section = { h: string; p: string[]; status?: Status };
export type Article = {
  slug: string; title: string; description: string; category: string; date: string;
  author?: string; tags: string[]; trending?: boolean; sections: Section[];
};
const REL = "Check Rockstar's official channels (rockstargames.com and its social accounts) for the latest on release timing.";

export const articles: Article[] = [
  {
    slug: "gta-6-hidden-easter-eggs-and-secrets",
    title: "GTA 6 Hidden Easter Eggs and Secrets",
    description: "What fans have spotted in the official GTA 6 trailers, what is confirmed, and what is only theory.",
    category: "easter-eggs", date: "2026-11-28", tags: ["easter eggs", "trailers", "secrets"], trending: true,
    sections: [
      { h: "How we label Easter eggs", status: "confirmed", p: [
        "Rockstar has not published an official Easter egg list. Everything below comes from fan observation of official trailers and the official website, so we separate what is visible on screen from what people infer.",
        "Anything not labelled Confirmed should be treated as unverified."] },
      { h: "Details visible in the trailers", status: "confirmed", p: [
        "Both trailers are packed with background detail: billboards, social-media-style clips, license plates, shop signs and radio-style audio. Fans slow these down frame by frame, and the visible text is easy to verify yourself.",
        "Seeing a detail is not the same as knowing it matters. A sign in a trailer may be set dressing rather than a clue."] },
      { h: "Fan theories about hidden meaning", status: "theory", p: [
        "Some players connect trailer details to possible story events or real-world Florida references. These are interpretations, not facts, and Rockstar has not confirmed them.",
        "We will update this guide when the full game allows details to be checked first-hand."] },
      { h: "How to hunt Easter eggs", status: "tips", p: [
        "Re-watch official trailers at reduced speed, note timestamps, and compare against Rockstar's official screenshots. Share findings with source links so others can verify.", REL] },
    ],
  },
  {
    slug: "gta-6-hidden-locations-in-leonida",
    title: "GTA 6 Hidden Locations in Leonida",
    description: "A guide to the regions of Leonida shown by Rockstar, and how to think about hidden places before exploring them yourself.",
    category: "hidden-locations", date: "2026-11-27", tags: ["leonida", "locations", "map"], trending: true,
    sections: [
      { h: "What we know about Leonida", status: "confirmed", p: [
        "GTA 6 is set in the fictional state of Leonida, which Rockstar has described as including Vice City and surrounding areas. Rockstar's official material names regions such as Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park. Verify names against the official site, as presentation can change.",
        "The setting is modelled on Florida-like landscapes: islands, swamps, farmland and a big city."] },
      { h: "No official hidden-location list exists", status: "confirmed", p: [
        "Rockstar has not published a list of secret places, so any article claiming exact hidden locations before players have explored the game should be treated with caution. We will not invent coordinates or names."] },
      { h: "Where players will likely look", status: "theory", p: [
        "Based on earlier GTA games, fans expect secrets in remote natural areas, off-shore islands, industrial sites and rooftops. This is an expectation drawn from series habits, not a confirmed feature."] },
      { h: "Exploration tips", status: "tips", p: [
        "Follow roads and waterways away from main routes, check high points for views, and note anything odd. Cross-check discoveries against several players before treating them as real."] },
    ],
  },
  {
    slug: "gta-6-mysteries-players-should-investigate",
    title: "GTA 6 Mysteries That Players Should Investigate",
    description: "Open questions about GTA 6, separated into confirmed facts, rumours and fan theories.",
    category: "mysteries", date: "2026-11-26", tags: ["mysteries", "theories", "story"],
    sections: [
      { h: "The open questions", status: "confirmed", p: [
        "Rockstar has revealed the setting, two lead characters and a tone of crime and pressure, but not the full story. Many questions are therefore genuinely open, such as how the leads' paths develop and how the wider cast fits together."] },
      { h: "Popular fan theories", status: "theory", p: [
        "Fans debate the meaning of trailer lines, character relationships and possible ties to earlier games. These ideas are creative readings only. None are confirmed.",
        "Treat any theory presented as a certainty with scepticism, including ours."] },
      { h: "Rumours", status: "rumour", p: [
        "Online leaks and rumours circulate constantly. We do not repost leaked confidential content, and we label anything unconfirmed as a rumour. If it did not come from Rockstar, it is not official."] },
      { h: "How to investigate well", status: "tips", p: [
        "Record where you found a clue, take screenshots, and try to reproduce it. Good mystery solving separates evidence from imagination."] },
    ],
  },
  {
    slug: "gta-6-rare-vehicles-guide",
    title: "GTA 6 Rare Vehicles Guide",
    description: "What vehicle types GTA 6 has shown so far, and what we do not yet know about rare vehicles.",
    category: "vehicles", date: "2026-11-25", tags: ["vehicles", "cars", "rare"],
    sections: [
      { h: "Vehicles shown so far", status: "confirmed", p: [
        "Official trailers show a mix of cars, motorbikes and watercraft in a Florida-inspired setting. Exact full vehicle lists have not been officially published."] },
      { h: "Rare vehicles: what is unconfirmed", status: "confirmed", p: [
        "Rockstar has not announced which vehicles are rare, how to obtain them, or how spawning works. Any detailed rare-vehicle list written before release is guesswork."] },
      { h: "What past games suggest", status: "theory", p: [
        "Earlier GTA titles hid special vehicles in specific places or tied them to events. Fans expect something similar, but there is no confirmation for GTA 6."] },
      { h: "Tips for finding vehicles", status: "tips", p: [
        "Explore wealthy neighbourhoods, marinas, airfields and industrial areas, and take note of where unusual vehicles appear."] },
    ],
  },
  {
    slug: "gta-6-characters-jason-and-lucia",
    title: "GTA 6 Characters: Jason and Lucia",
    description: "Everything Rockstar has officially shown about GTA 6's lead characters, Jason and Lucia.",
    category: "characters", date: "2026-11-24", tags: ["jason", "lucia", "characters"], trending: true,
    sections: [
      { h: "Lucia Caminos", status: "confirmed", p: [
        "Lucia is one of the two playable leads confirmed by Rockstar. Trailer 1 introduced her, and Rockstar's official site gives her profile. Her story is described in official material as one of fighting to survive."] },
      { h: "Jason Duval", status: "confirmed", p: [
        "Jason is the second lead. Rockstar's site describes his path into the criminal world. Read his official profile on rockstargames.com for the exact wording."] },
      { h: "Supporting cast", status: "confirmed", p: [
        "Rockstar's official site also introduces additional characters. We recommend reading those profiles directly rather than relying on secondhand summaries."] },
      { h: "Story speculation", status: "theory", p: [
        "Fans speculate about how Jason and Lucia's stories intersect. Until the game releases, these are interpretations only."] },
    ],
  },
  {
    slug: "gta-6-beginner-tips-and-tricks",
    title: "GTA 6 Beginner Tips and Tricks",
    description: "General beginner advice for GTA 6, based on how open-world crime games usually play.",
    category: "gameplay-guides", date: "2026-11-23", tags: ["beginner", "tips", "guide"],
    sections: [
      { h: "A note on tips", status: "tips", p: [
        "Specific mechanics can change at launch and in updates. This guide offers general open-world advice and avoids claiming exact systems that Rockstar has not detailed."] },
      { h: "Learn the basics first", status: "tips", p: [
        "Spend your first hours on the main story, learn the controls and get used to driving and shooting. Visit the settings menu and adjust the camera and aim assist to your taste."] },
      { h: "Explore, but stay safe", status: "tips", p: [
        "Open worlds reward curiosity. Save often if the game allows it, and avoid drawing attention from law enforcement before you can handle it."] },
      { h: "Use official sources", status: "confirmed", p: [
        "Rockstar's support pages and official social channels are the best place for verified gameplay information. " + REL] },
    ],
  },
  {
    slug: "gta-6-map-guide",
    title: "GTA 6 Map Guide",
    description: "A guide to the known regions of Leonida, and how to read the GTA 6 map responsibly.",
    category: "gameplay-guides", date: "2026-11-22", tags: ["map", "leonida", "regions"],
    sections: [
      { h: "Regions named by Rockstar", status: "confirmed", p: [
        "Official material has named Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park. Rockstar's site is the authority for names and descriptions."] },
      { h: "Map size claims", status: "rumour", p: [
        "Figures for map size, comparison to earlier games, and point-of-interest counts frequently appear online. Unless Rockstar published them, treat them as rumour or estimates."] },
      { h: "Reading a map well", status: "tips", p: [
        "Learn major highways first, then neighbourhoods and shortcuts. A good mental map makes missions and escapes easier."] },
      { h: "Related reading", status: "tips", p: ["See our guide to hidden locations in Leonida for exploration ideas."] },
    ],
  },
  {
    slug: "gta-6-interesting-details-you-may-have-missed",
    title: "GTA 6 Interesting Details You May Have Missed",
    description: "Verified details from official GTA 6 material that are easy to overlook.",
    category: "news", date: "2026-11-21", tags: ["details", "trailers", "news"],
    sections: [
      { h: "Where to read verified details", status: "confirmed", p: [
        "Rockstar's official website, trailers and screenshots are the primary source. We recommend rewatching them with sound on and subtitles off, then comparing what you see with the official descriptions."] },
      { h: "Smaller details worth noticing", status: "confirmed", p: [
        "Background signage, clothing, vehicle styles and crowd behaviour all communicate setting and tone. These are visible in official footage and can be checked by anyone."] },
      { h: "Be careful with 'new details' claims", status: "rumour", p: [
        "Videos promising shocking hidden details often exaggerate. If a claim cannot be verified against an official source, treat it as unverified."] },
    ],
  },
  {
    slug: "gta-6-wildlife-and-animals-guide",
    title: "GTA 6 Wildlife and Animals Guide",
    description: "What wildlife GTA 6 has shown in official material, and what remains unconfirmed.",
    category: "gameplay-guides", date: "2026-11-20", tags: ["wildlife", "animals", "nature"],
    sections: [
      { h: "Wildlife in official footage", status: "confirmed", p: [
        "The setting draws on Florida-style swamps, coasts and wetlands, and official trailers show animals such as alligators. Check the trailers for the complete visible list, since we avoid listing species we cannot verify."] },
      { h: "Hunting, collecting and interaction", status: "rumour", p: [
        "Whether you can hunt, photograph or interact with specific animals has not been detailed by Rockstar. Claims you read online should be treated as unconfirmed."] },
      { h: "Where to look for animals", status: "tips", p: [
        "Rivers, swamps, parks and coastal areas are the sensible places to explore for animal life. Move slowly, and be careful near dangerous animals."] },
    ],
  },
  {
    slug: "gta-6-best-gameplay-tips",
    title: "GTA 6 Best Gameplay Tips",
    description: "Practical, system-agnostic gameplay tips to get more out of GTA 6.",
    category: "gameplay-guides", date: "2026-11-19", tags: ["tips", "gameplay", "guide"], trending: true,
    sections: [
      { h: "Build good habits", status: "tips", p: [
        "Keep your vehicles and weapons organised, learn the radio and phone interfaces, and pay attention to mission objectives and map markers."] },
      { h: "Play with both leads in mind", status: "confirmed", p: [
        "Rockstar has confirmed two lead characters, Lucia and Jason. How switching or story structure works is for the game itself to show, so check official information and the in-game tutorials."] },
      { h: "Learn from the community", status: "tips", p: [
        "Once players have the game, forums and videos spread techniques quickly. Verify advice before relying on it, as patches can change mechanics."] },
      { h: "Stay current", status: "confirmed", p: [REL] },
    ],
  },
];

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const sorted = () => [...articles].sort((a, b) => b.date.localeCompare(a.date));
export const bySlug = (s: string) => articles.find((a) => a.slug === s);
export const wordCount = (a: Article) => a.sections.reduce((n, s) => n + (s.h + " " + s.p.join(" ")).split(/\s+/).length, 0);
export const readingTime = (a: Article) => Math.max(1, Math.ceil(wordCount(a) / 200));
export const related = (a: Article, n = 3) =>
  articles.filter((x) => x.slug !== a.slug)
    .map((x) => ({ x, s: (x.category === a.category ? 2 : 0) + x.tags.filter((t) => a.tags.includes(t)).length }))
    .sort((p, q) => q.s - p.s).slice(0, n).map((r) => r.x);
export const fmtDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
