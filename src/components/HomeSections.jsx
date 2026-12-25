"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

const steps = ["Explore catering packages", "Submit your event requirements", "Get your booking confirmed", "Enjoy your event"];
const reasons = ["Verified catering partners", "Flexible catering packages", "Transparent pricing", "Easy booking management", "Secure online payments"];

export default function HomeSections() {
  const [reviews, setReviews] = useState([]);
  useEffect(() => { api("/reviews").then(setReviews).catch(() => {}); }, []);
  return (
    <div className="shell space-y-20 py-16">
      <section>
        <h2 className="text-4xl font-semibold">How CaterPro works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">{steps.map((s, i) => <li key={s} className="rounded-3xl bg-white p-6"><p className="text-4xl text-primary">{i + 1}</p><p className="mt-3 font-semibold">{s}</p></li>)}</ol>
      </section>
      <section>
        <h2 className="text-4xl font-semibold">Why choose CaterPro?</h2>
        <ul className="mt-8 divide-y divide-neutral-300">{reasons.map((r) => <li key={r} className="py-4 text-xl">{r}</li>)}</ul>
      </section>
      {reviews.length > 0 && (
        <section>
          <h2 className="text-4xl font-semibold">What customers say</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{reviews.map((r) => <blockquote key={r._id} className="rounded-3xl bg-white p-6"><p>{r.comment}</p><footer className="mt-3 text-sm">{r.name}, {r.rating}/5</footer></blockquote>)}</div>
        </section>
      )}
      <section className="notch !rounded-3xl p-10 text-center before:hidden after:hidden">
        <h2 className="text-3xl font-semibold">Run a catering business?</h2>
        <Link href="/contact" className="btn mt-6 rounded-2xl">Join CaterPro</Link>
      </section>
    </div>
  );
}
