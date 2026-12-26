export function Stats({ cards }) {
  return <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-3">{cards.map(([l, v]) => <div key={l} className="border border-base-300 bg-base-200 p-4"><p className="text-xs text-muted">{l}</p><p className="text-2xl tabular-nums">{v}</p></div>)}</div>;
}
export function Bars({ title, rows }) {
  const max = Math.max(...rows.map((r) => r[1]), 1);
  return (
    <section className="mt-8"><h2 className="mb-3 text-2xl">{title}</h2>
      {rows.length === 0 && <p className="text-sm text-muted">Nothing to chart yet.</p>}
      {rows.map(([l, v]) => <div key={l} className="mb-2 text-sm"><div className="flex justify-between"><span>{l}</span><span>{v}</span></div><div className="h-2 bg-base-300"><div className="h-2 bg-primary" style={{ width: `${(v / max) * 100}%` }} /></div></div>)}
    </section>
  );
}
