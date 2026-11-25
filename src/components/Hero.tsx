"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-navy md:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
              Established collection house
            </p>
          </div>
          <h1 className="font-display text-5xl leading-[0.95] text-navy md:text-7xl">
            Covers with
            <br />
            quiet luxury.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-navy/70">
            AKY Collections curates parachute covers, rexine, rainwear and seasonal
            pieces — tailored for Pakistan’s roads, weather, and everyday ride.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="bg-gold px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy transition hover:bg-navy hover:text-gold"
            >
              Browse the house
            </Link>
            <Link
              href="/category/parachute"
              className="border border-navy px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy transition hover:border-gold hover:text-gold"
            >
              Parachute line
            </Link>
          </div>
          <div className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-gold/40 pt-6">
            {[
              ["100k+", "Riders"],
              ["4.7", "Rating"],
              ["7", "Lines"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-navy">{value}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-navy/50">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative md:pl-8"
        >
          <div className="ornate-frame relative bg-navy-deep p-4 md:p-8">
            <Image
              src="/bannerr.png"
              alt="AKY Collections featured cover"
              width={720}
              height={560}
              priority
              className="h-auto w-full object-contain"
            />
            <div className="absolute -left-3 bottom-8 hidden bg-gold px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy md:block">
              Signature line
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
