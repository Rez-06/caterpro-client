"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function Hero() {
  const still = useReducedMotion();
  return (
    <section className="-mt-16 bg-linear-to-b from-[#3d0714] via-[#9f1d35] to-[#f5f5f7] pt-36 text-center text-white">
      <motion.div className="shell" initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-5xl font-semibold md:text-8xl">Good food,<br />well arranged.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg">Compare catering packages, see every dish, and pay only after your event is served.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/packages" className="btn rounded-2xl border-0 bg-black px-8 text-white">Explore Catering Services</Link>
          <Link href="/contact" className="btn glass rounded-2xl px-8 text-black">Become a Catering Partner</Link>
        </div>
        <img src="/hero.jpg" alt="Catered buffet table" className="glass mt-14 h-64 w-full rounded-3xl object-cover p-2 md:h-[28rem]" />
      </motion.div>
    </section>
  );
}
