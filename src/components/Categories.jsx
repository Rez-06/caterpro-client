"use client";
import Link from "next/link";
import { useLoad } from "@/lib/useLoad";
const tiles = [["Wedding Catering", "wedding"], ["Corporate Catering", "executive"], ["Birthday Party Catering", "gala"], ["Outdoor Event Catering", "live"], ["Family Gathering Catering", "../hero"]];
export default function Categories() {
  const [rows] = useLoad("/categories");
  return (
    <section>
      <h2 className="mb-8 text-4xl">Popular categories</h2>
      <div className="grid gap-4 md:grid-cols-6">{tiles.map(([name, img], i) => (
        <Link key={name} href={`/packages?category=${rows?.find((c) => c.name === name)?._id || ""}`} className={`relative flex h-64 items-end bg-primary bg-cover bg-center p-5 ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`} style={{ backgroundImage: `linear-gradient(transparent, rgb(24 6 10 / .85)), url(/categories/${img}.jpg)` }}>
          <h3 className="font-display text-3xl text-base-100">{name}</h3>
        </Link>))}</div>
    </section>
  );
}
