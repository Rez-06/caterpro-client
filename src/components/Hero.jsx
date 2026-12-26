"use client";
import { motion } from "motion/react";
import Button from "./ui/Button";

export default function Hero() {
  return (
    <>
      <section className="bg-primary bg-cover bg-center text-base-100" style={{ backgroundImage: "linear-gradient(90deg, rgb(40 6 14 / .94), rgb(40 6 14 / .35)), url(/hero.jpg)" }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl px-5 py-28 md:py-44">
          <h1 className="max-w-2xl text-5xl md:text-7xl">A banquet worthy of the occasion.</h1>
          <p className="mt-5 max-w-md">Choose a menu, set your guest count, and pay after your event is served.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button dark href="/packages">Explore catering</Button><Button dark variant="secondary" href="/contact">Become a partner</Button></div>
        </motion.div>
      </section>
      <ul className="mx-auto grid max-w-6xl gap-2 border-b border-base-300 px-5 py-5 text-sm text-muted md:grid-cols-3">
        <li>Admin-authorized kitchens</li><li>Menu and price saved at booking</li><li>Payment after the event</li>
      </ul>
    </>
  );
}
