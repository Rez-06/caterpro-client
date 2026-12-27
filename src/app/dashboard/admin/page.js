"use client";
import PageLoader from "@/components/PageLoader";
import { useLoad } from "@/lib/useLoad";
import { Stats, Bars } from "@/components/Charts";

export default function Page() {
  const [s] = useLoad("/stats");
  const [managers] = useLoad("/users?role=manager");
  if (!s || !managers) return <PageLoader />;
  return (
    <>
      <h1 className="text-4xl">Platform overview</h1>
      <Stats cards={[["Customers", s.customers], ["Managers", s.managers], ["Packages", s.packages], ["Bookings", s.total[0]?.n || 0],
        ["Completed events", s.statuses.find((x) => x._id === "Completed")?.count || 0], ["Revenue received (BDT)", s.monthly.reduce((n, m) => n + m.revenue, 0)], ["Awaiting payment", s.awaiting.length]]} />
      <Bars title="Monthly revenue (BDT)" rows={s.monthly.map((m) => [m._id, m.revenue])} />
      <Bars title="Bookings per manager" rows={s.perManager.map((x) => [managers.find((m) => m._id === x._id)?.name || x._id, x.count])} />
      <Bars title="Booking statuses" rows={s.statuses.map((x) => [x._id, x.count])} />
      <Bars title="Popular packages" rows={s.popular.map((x) => [x._id, x.count])} />
    </>
  );
}

