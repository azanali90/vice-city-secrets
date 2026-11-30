import Link from "next/link";
export const metadata = { title: "Page Not Found", robots: { index: false } };
export default function NotFound() {
  return (<div className="mx-auto max-w-xl px-4 py-24 text-center">
    <p className="font-display text-8xl text-hot">404</p>
    <h1 className="mt-2 text-3xl font-bold">Wrong turn in Vice City</h1>
    <p className="mt-3 text-zinc-400">That page does not exist. Try searching or head back to the homepage.</p>
    <Link href="/" className="btn mt-6">Back to Home</Link>
  </div>);
}
