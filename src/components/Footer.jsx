"use client";
import toast from "react-hot-toast";
import Link from "next/link";
import Button from "./ui/Button";

const cols = [["Regions", [["Dhaka", "/packages"]]], ["Partners", [["Partner onboarding", "/contact"]]], ["Company", [["About Us", "/about"], ["Services", "/packages"], ["Contact", "/contact"]]], ["Legal", [["Terms", "/terms"], ["Privacy", "/privacy"]]]];

export default function Footer() {
  return (
    <footer className="border-t border-accent bg-primary text-base-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 text-sm md:grid-cols-4">
        <div className="md:col-span-4"><p className="font-display text-3xl"><img src="/icon.png" alt="" className="mr-2 inline h-8 w-8" />CaterPro</p><p className="mt-2">Catering packages and event booking in one place.</p></div>{cols.map(([t, l]) => <div key={t} className="flex flex-col gap-2"><p className="text-accent">{t}</p>{l.map(([n, h]) => <Link key={n} href={h}>{n}</Link>)}</div>)}
        <div className="flex gap-3 md:col-span-4"><input type="email" aria-label="Email for newsletter" placeholder="Email for our newsletter" className="h-11 w-full max-w-xs border border-base-100/40 bg-transparent px-3" /><Button dark onClick={() => toast.success("Thanks for subscribing")}>Subscribe</Button></div>
        <p className="md:col-span-4">CaterPro &middot; hello@caterpro.example &middot; <a href="https://x.com">X</a> &middot; &copy; 2026</p>
      </div>
    </footer>
  );
}



