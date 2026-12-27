import { Bodoni_Moda } from "next/font/google";
const price = Bodoni_Moda({ subsets: ["latin"] });

export default function PackageCard({ p, category, children }) {
  const image = !p.image || p.image.includes("placehold.co") ? "/hero.jpg" : p.image;
  return (
    <article className="flex h-full flex-col border border-base-content/20 bg-base-200">
      <img src={image} alt={p.name} className="h-56 w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{p.isSampleData ? "Sample menu" : category || "Catering"}</p>
        <h3 className="mt-2 font-display text-3xl font-semibold">{p.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{p.description}</p>
        <div className="mb-5 mt-auto flex items-end justify-between gap-4 border-t border-accent/50 pt-5">
          <div><p className="text-primary"><span className="mr-1 text-xl">&#2547;</span><span className={`${price.className} text-4xl italic`}>{p.price}</span></p><p className="text-xs text-muted">per guest</p></div>
          <div className="text-right"><p className="text-lg tabular-nums">{p.minGuests}+</p><p className="text-xs text-muted">minimum guests</p></div>
        </div>
        {children}
      </div>
    </article>
  );
}

