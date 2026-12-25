"use client";
import Link from "next/link";
import { authClient } from "@/lib/client";

export default function UserMenu() {
  const { data, isPending } = authClient.useSession();
  if (isPending) return <span className="loading loading-spinner loading-sm" />;
  if (!data) return (
    <div className="flex gap-1">
      <Link href="/login" className="btn btn-ghost btn-sm rounded-xl">Login</Link>
      <Link href="/register" className="btn btn-sm rounded-xl border-0 bg-white text-black">Register</Link>
    </div>
  );
  const logout = async () => { await authClient.signOut(); window.location.assign("/"); };
  return (
    <details className="dropdown dropdown-end">
      <summary className="btn btn-ghost btn-circle">
        {data.user.image
          ? <img src={data.user.image} alt="Profile" className="h-9 w-9 rounded-full object-cover" />
          : <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-white">{data.user.name[0]}</span>}
      </summary>
      <ul className="dropdown-content menu mt-2 w-44 rounded-2xl bg-white text-black shadow-lg">
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><button onClick={logout}>Logout</button></li>
      </ul>
    </details>
  );
}

