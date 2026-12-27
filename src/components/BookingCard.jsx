const tones = { Pending: "border-accent text-base-content", Completed: "border-green-700 text-green-800", Rejected: "border-red-700 text-red-700", Cancelled: "border-red-700 text-red-700" };

export default function BookingCard({ b, children }) {
  const image = !b.package.image || b.package.image.includes("placehold.co") ? "/hero.jpg" : b.package.image;
  const facts = [["Date", new Date(b.eventDate).toLocaleDateString("en-GB")], ["Guests", b.guests], ["Total", `BDT ${b.total.toLocaleString("en-US")}`]];
  return (
    <article className="flex flex-col border border-base-content/20 bg-base-200">
      <img src={image} alt={b.package.name} className="h-36 w-full object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <span className={`self-start border px-3 py-1 text-[11px] uppercase tracking-[0.12em] ${tones[b.status] || "border-primary text-primary"}`}>{b.status}</span>
        <h3 className="mt-3 font-display text-2xl font-semibold">{b.package.name}</h3>
        <p className="text-sm text-muted">{[b.eventType, b.location].filter(Boolean).join(" at ")}</p>
        <dl className="my-4 grid grid-cols-3 gap-2 border-y border-accent/50 py-3 text-sm">
          {facts.map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="font-medium tabular-nums">{v}</dd></div>)}
        </dl>
        <p className="mb-4 text-sm">Payment: <b>{b.paymentStatus === "Pending" && b.status === "Completed" ? "Awaiting payment" : b.paymentStatus}</b></p>
        <div className="mt-auto flex flex-wrap gap-3">{children}</div>
      </div>
    </article>
  );
}
