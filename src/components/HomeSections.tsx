"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { api } from "@/lib/client";
import { categories } from "@/data/catering";
import Button from "./ui/Button";

const steps = [["Choose", "Compare menus and prices."], ["Request", "Send date, venue and guest count."], ["Confirm", "The manager accepts your booking."], ["Celebrate", "Pay once the event is complete."]];
const reasons = [["Authorized partners", "Only an admin can grant manager access."], ["Clear pricing", "The server multiplies the listed price by your guest count."], ["A fixed record", "Each booking keeps its menu and price."], ["Protected payment", "Checkout opens only after the event is completed."]];
const fade = { initial: { opacity: 0, y: 8 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: "some" as const } };

export default function HomeSections() {
  const [reviews, setReviews] = useState<any[]>([]);
  useEffect(() => { api("/reviews").then(setReviews).catch(() => {}); }, []);
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-5 pb-24">
      <motion.section {...fade}>
        <h2 className="mb-8 text-4xl">Popular categories</h2>
        <div className="grid gap-4 md:grid-cols-3">{categories.map((c, i) => (
          <div key={c.name} className={`group relative h-64 overflow-hidden bg-primary ${i === 0 || i === 3 ? "md:col-span-2" : ""}`}>
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `linear-gradient(transparent, rgb(24 6 10 / .85)), url(${c.image})` }} />
            <h3 className="absolute bottom-5 left-5 font-display text-3xl text-base-100">{c.name}</h3>
          </div>))}</div>
      </motion.section>
      <motion.section {...fade}>
        <h2 className="mb-8 text-4xl">How CaterPro works</h2>
        <ol className="grid border-t border-accent md:grid-cols-4">{steps.map(([t, d], i) => <li key={t} className="py-6 pr-6"><span className="text-sm tabular-nums text-accent">0{i + 1}</span><p className="mt-2 font-medium">{t}</p><p className="text-sm text-muted">{d}</p></li>)}</ol>
      </motion.section>
      <motion.section {...fade}>
        <h2 className="mb-8 text-4xl">Why choose CaterPro?</h2>
        <dl className="grid gap-x-12 md:grid-cols-2">{reasons.map(([t, d]) => <div key={t} className="border-t border-base-300 py-6"><dt className="font-medium">{t}</dt><dd className="mt-1 text-sm text-muted">{d}</dd></div>)}</dl>
      </motion.section>
      {reviews.length > 0 && <section className="grid gap-6 md:grid-cols-3">{reviews.map((r) => <blockquote key={r._id} className="border-t border-accent pt-4"><p>{r.comment}</p><footer className="mt-2 text-sm text-muted">{r.name}, {r.rating}/5</footer></blockquote>)}</section>}
      <section className="bg-primary p-12 text-base-100"><h2 className="mb-6 text-4xl">Bring your kitchen to CaterPro.</h2><Button dark href="/contact">Become a partner</Button></section>
    </div>
  );
}
