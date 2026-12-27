"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/client";
import Button from "./ui/Button";

const links = [["Home", "/"], ["Catering Services", "/packages"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data, isPending } = authClient.useSession();
  const items = links.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="text-sm hover:text-primary">{l}</Link>);
  const logout = async () => { await authClient.signOut(); window.location.assign("/"); };
  const account = isPending ? null : data ? (
    <details className="dropdown dropdown-end">
      <summary className="cursor-pointer list-none" aria-label="Account menu">
        {data.user.image ? <img src={data.user.image} alt="" className="h-9 w-9 object-cover" /> : <span className="grid h-9 w-9 place-items-center border border-accent font-display text-xl">{data.user.name[0]}</span>}
      </summary>
      <div className="dropdown-content mt-3 flex w-40 flex-col gap-3 border border-base-300 bg-base-100 p-4 text-sm">
        <Link href="/dashboard">Dashboard</Link><button className="cursor-pointer text-left transition-colors hover:font-medium hover:text-red-700" onClick={logout}>Logout</button>
      </div>
    </details>
  ) : (<div className="hidden items-center gap-4 md:flex"><Link href="/login" className="text-sm">Login</Link><Button href="/register">Register</Button></div>);
  return (
    <header className="sticky top-0 z-50 border-b border-accent/40 bg-base-100">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="font-display text-3xl font-semibold text-primary"><img src="/icon.png" alt="" className="mr-2 inline h-8 w-8" />CaterPro</Link>
        <nav className="hidden gap-8 md:flex">{items}</nav>
        <div className="flex items-center gap-4">{account}<button className="text-sm md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button></div>
      </div>
      {open && <nav className="flex flex-col gap-4 px-5 pb-5 md:hidden">{items}{!isPending && !data && <><Link href="/login">Login</Link><Link href="/register">Register</Link></>}</nav>}
    </header>
  );
}




