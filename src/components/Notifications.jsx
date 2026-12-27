"use client";
import { useLoad } from "@/lib/useLoad";
export default function Notifications() {
  const [rows] = useLoad("/me/notifications");
  return rows?.length ? <section className="my-6"><h2 className="text-2xl">Notifications</h2>{rows.slice(0, 5).map((n) => <p key={n._id} className="border-b border-base-300 py-2 text-sm">{n.message}</p>)}</section> : null;
}
