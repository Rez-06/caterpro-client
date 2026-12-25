"use client";
import Link from "next/link";
import { useState } from "react";

const links = [["Home", "/"], ["Catering Services", "/packages"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const items = links.map(([label, href]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} className="text-sm text-neutral-700 hover:text-primary">{label}</Link>
  ));
  return (
    <header className="sticky top-3 z-50 shell">
      <nav className="glass rounded-3xl px-5 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold">CaterPro</Link>
          <div className="hidden gap-7 md:flex">{items}</div>
          <div className="hidden gap-2 md:flex">
            <Link href="/login" className="btn btn-ghost btn-sm rounded-full">Login</Link>
            <Link href="/register" className="btn btn-primary btn-sm rounded-full">Register</Link>
          </div>
          <button className="btn btn-ghost btn-sm md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
        {open && (
          <div className="flex flex-col gap-4 pt-4 md:hidden">
            {items}
            <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
            <Link href="/register" onClick={() => setOpen(false)}>Register</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
