import Button from "@/components/ui/Button";

const roles = [["Customers", "Compare packages, read full menus, request a date and pay after the event."], ["Catering managers", "Publish packages, accept requests, track events and follow payments."], ["Administrators", "Authorize caterers, manage categories and resolve booking problems."]];
const values = [["Clear pricing", "A fixed price per head, multiplied by your guest count."], ["No advance", "Payment opens only when your event is marked completed."], ["A lasting record", "Every booking keeps the menu and price you agreed to."]];

export default function Page() {
  return (
    <>
      <section className="bg-primary px-5 py-24 text-center text-base-100"><h1 className="text-5xl md:text-6xl">Hospitality, made orderly.</h1><p className="mx-auto mt-5 max-w-xl">CaterPro brings menus, bookings and payments into one place, so planning a feast does not take a dozen phone calls.</p></section>
      <div className="mx-auto max-w-6xl space-y-16 px-5 py-20">
        {[["Who we serve", roles], ["What we stand for", values]].map(([title, list]) => (
          <section key={title}><h2 className="mb-6 text-4xl">{title}</h2><div className="grid gap-6 md:grid-cols-3">{list.map(([t, d]) => <div key={t} className="border-t border-accent pt-4"><p className="font-medium">{t}</p><p className="mt-2 text-sm text-muted">{d}</p></div>)}</div></section>
        ))}
        <Button href="/packages">Explore catering</Button>
      </div>
    </>
  );
}
