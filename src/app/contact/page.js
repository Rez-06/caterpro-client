"use client";
import Button from "@/components/ui/Button";

const box = "w-full border border-base-content/30 bg-base-100 p-3 text-sm";
const faqs = [["When do I pay?", "After the caterer marks your event completed."], ["Can I cancel?", "Yes, while the request is still pending."], ["How do I become a partner?", "Send us your business details. An admin authorizes manager accounts."]];

export default function Page() {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    window.location.href = `mailto:hello@caterpro.example?subject=${encodeURIComponent(f.get("topic"))}&body=${encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}`)}`;
  }
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
      <section>
        <h1 className="text-5xl">Contact us</h1>
        <p className="my-4 text-muted">Questions, booking problems or partnership requests. Dhaka, Bangladesh. hello@caterpro.example</p>
        {faqs.map(([q, a]) => <details key={q} className="border-t border-base-300 py-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm text-muted">{a}</p></details>)}
      </section>
      <form onSubmit={send} className="space-y-3 border border-base-300 bg-base-200 p-8">
        <input name="name" required aria-label="Your name" placeholder="Your name" className={box} />
        <select name="topic" aria-label="Topic" className={box}><option>General question</option><option>Report a booking issue</option><option>Become a catering partner</option></select>
        <textarea name="message" required rows={6} aria-label="Message" placeholder="Your message" className={box} />
        <Button type="submit" className="w-full">Open in email app</Button>
      </form>
    </div>
  );
}
