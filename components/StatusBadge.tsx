import type { Status } from "@/lib/articles";
const M: Record<Status, [string, string]> = {
  confirmed: ["✔ Confirmed by official material", "border-emerald-500/50 text-emerald-300"],
  rumour: ["⚠ Rumour / unconfirmed", "border-amber-500/50 text-amber-300"],
  theory: ["💭 Fan theory / speculation", "border-ice/50 text-ice"],
  tips: ["🎯 Tips", "border-neon/50 text-neon"],
};
export default function StatusBadge({ s }: { s: Status }) {
  return <span className={`mb-3 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${M[s][1]}`}>{M[s][0]}</span>;
}
