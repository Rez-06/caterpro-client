import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-neutral-300 py-12 text-sm text-neutral-600">
      <div className="shell grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-neutral-900">CaterPro</p>
          <p className="mt-2">Catering packages and event booking in one place.</p>
          <p className="mt-4">hello@caterpro.example</p>
          <a href="https://x.com" aria-label="X" className="mt-3 inline-block"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.967 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/packages">Services</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="text-neutral-900">Get our newsletter</p>
          <div className="mt-3 flex gap-2">
            <input type="email" placeholder="Email address" aria-label="Email address" className="input input-sm rounded-full" />
            <button type="button" className="btn btn-primary btn-sm rounded-full">Subscribe</button>
          </div>
        </div>
      </div>
      <p className="shell mt-10">&copy; 2026 CaterPro</p>
    </footer>
  );
}
