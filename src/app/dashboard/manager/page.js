"use client";
import Notifications from "@/components/Notifications";
import PageLoader from "@/components/PageLoader";
import { useLoad } from "@/lib/useLoad";
import { Stats, Bars } from "@/components/Charts";

export default function Page() {
  const [s] = useLoad("/stats");
  if (!s) return <PageLoader />;
  const count = (k) => s.statuses.find((x) => x._id === k)?.count || 0;
  return (
    <>
      <h1 className="text-4xl">Overview</h1><Notifications />
      <Stats cards={[["Packages", s.packages], ["Booking requests", s.total[0]?.n || 0], ["Confirmed", count("Confirmed")], ["Completed", count("Completed")],
        ["Revenue received (BDT)", s.monthly.reduce((n, m) => n + m.revenue, 0)], ["Successful transactions", s.monthly.reduce((n, m) => n + m.count, 0)], ["Awaiting payment", s.awaiting.length]]} />
      <Bars title="Monthly revenue (BDT)" rows={s.monthly.map((m) => [m._id, m.revenue])} />
      <Bars title="Booking statuses" rows={s.statuses.map((x) => [x._id, x.count])} />
      <Bars title="Popular packages" rows={s.popular.map((x) => [x._id, x.count])} />
    </>
  );
}



