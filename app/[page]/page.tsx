import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES } from "@/lib/pages";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));
export function generateMetadata({ params }: { params: { page: string } }): Metadata {
  const p = PAGES[params.page]; if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/${params.page}` } };
}
export default function Page({ params }: { params: { page: string } }) {
  const p = PAGES[params.page]; if (!p) notFound();
  return (<div className="mx-auto max-w-3xl px-4 py-12">
    <h1 className="font-display text-5xl">{p.title}</h1>
    <div className="prose-vc mt-6">{p.body.map((b, i) => <section key={i}>{b.h && <h2>{b.h}</h2>}<p>{b.p}</p></section>)}</div>
  </div>);
}
