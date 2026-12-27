"use client";
import PageLoader from "@/components/PageLoader";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/client";
import Button from "@/components/ui/Button";

const menus = {
  customer: [["Overview", ""], ["Explore packages", "/packages"], ["My bookings", "/bookings"], ["Profile", "/profile"]],
  manager: [["Overview", ""], ["Packages", "/packages"], ["Requests", "/bookings"], ["Events", "/events"], ["Payments", "/payments"], ["Profile", "/profile"]],
  admin: [["Overview", ""], ["Managers", "/managers"], ["Customers", "/customers"], ["Packages", "/packages"], ["Categories", "/categories"], ["Bookings", "/bookings"], ["Transactions", "/transactions"], ["Profile", "/profile"]],
};

export default function Layout({ children }) {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => { if (!isPending && !data) router.replace("/login"); }, [isPending, data, router]);
  if (isPending || !data) return <PageLoader />;
  const role = data.user.role || "customer";
  const area = path.split("/")[2];
  if (area && area !== role) return <div className="p-20 text-center"><h1 className="mb-6 text-4xl">You don't have access to this page</h1><Button href="/">Return home</Button></div>;
  return (
    <div className="grid min-h-screen md:grid-cols-[15rem_1fr]">
      <aside className="border-b border-base-300 bg-base-200 p-5 md:border-b-0 md:border-r">
        <p className="font-medium">{data.user.name}</p><p className="text-sm capitalize text-muted">{role}</p>
        <nav className="mt-5 flex gap-4 overflow-x-auto md:flex-col">
          {menus[role].map(([label, sub]) => {
            const href = `/dashboard/${role}${sub}`;
            return <Link key={href} href={href} className={`whitespace-nowrap border-b py-1 text-sm ${path === href ? "border-accent" : "border-transparent"}`}>{label}</Link>;
          })}
        </nav>
      </aside>
      <div className="min-w-0 p-5 md:p-10">{children}</div>
    </div>
  );
}



