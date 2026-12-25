import Link from "next/link";

export default function PackageCard({ item, category }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">
      <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold">{item.name}</h3>
        <p className="mt-1 line-clamp-2 text-neutral-600">{item.description}</p>
        <p className="mt-3 text-sm">{category || "Catering"}, minimum {item.minGuests} guests</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="font-semibold">BDT {item.price} per person</p>
          <Link href={`/packages/${item._id}`} className="btn btn-primary btn-sm rounded-full">View Details</Link>
        </div>
      </div>
    </article>
  );
}
