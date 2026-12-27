export default function CardLoader() {
  return [0, 1, 2].map((i) => (
    <div key={i} role="status" aria-label="Loading package" className="flex h-[30rem] flex-col border border-base-content/20 bg-base-200">
      <div className="grid h-56 place-items-center bg-base-300">
        <div className="glow grid h-24 w-24 place-items-center rounded-full border border-accent" style={{ animationDelay: `${i * 0.25}s` }}><div className="h-14 w-14 rounded-full border border-accent" /></div>
      </div>
      <div className="glow space-y-4 p-6"><div className="h-6 w-2/3 bg-base-300" /><div className="h-3 bg-base-300" /><div className="h-3 w-4/5 bg-base-300" /><div className="mt-10 h-10 w-1/3 bg-base-300" /></div>
    </div>
  ));
}
