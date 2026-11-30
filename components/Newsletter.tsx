"use client";
import { useState } from "react";
// UI only. To make it work, set the form `action` to your free Buttondown/MailerLite/Netlify Forms endpoint.
export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="card mx-auto max-w-3xl p-8 text-center" aria-labelledby="nl">
      <h2 id="nl" className="font-display text-3xl">Get new discoveries first</h2>
      <p className="mt-2 text-zinc-400">One email when we publish something big. No spam.</p>
      {done ? <p className="mt-5 text-ice">Thanks! (Demo only: connect an email provider to store signups.)</p> : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input type="email" required placeholder="you@example.com" aria-label="Email address" className="flex-1 rounded-lg border border-line bg-ink px-4 py-3 outline-none focus:border-neon" />
          <button className="btn">Subscribe</button>
        </form>)}
    </section>
  );
}
