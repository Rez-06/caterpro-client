"use client";
import Link from "next/link";
import { useState } from "react";
import UserMenu from "./UserMenu";

const links = [["Home", "/"], ["Catering Services", "/packages"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const items = links.map(([label, href]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} className="text-sm text-neutral-300 transition-colors hover:text-white">{label}</Link>
  ));
  return (
    <header className="sticky top-0 z-50 h-16">
      <nav className="notch mx-auto w-[calc(100%-3.5rem)] px-4 py-3 md:w-fit">
        <div className="flex items-center justify-between gap-12">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V8M10.5 7h3" /></svg>
            </span>
            CaterPro
          </Link>
          <div className="hidden gap-7 md:flex">{items}</div>
          <div className="flex items-center gap-1">
            <UserMenu />
            <button className="btn btn-ghost btn-sm md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
          </div>
        </div>
        {open && <div className="flex flex-col gap-4 pt-4 md:hidden">{items}</div>}
      </nav>
    </header>
  );
}
