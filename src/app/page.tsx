"use client"

import Hero from "@/components/Hero"
import ProductCard from "@/components/ProductCard"
import { Products } from "@/lib/products"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const categoryOrder = ["Parachute", "Rexine", "Car Top Cover", "Rain Suites", "Japani Rexine", "Comando Covers", "Shawls"]
  const productGroups = categoryOrder
    .map((category) => ({
      category,
      products: Products.filter((p) => p.category === category),
    }))
    .filter((group) => group.products.length > 0)

  const categories = [
    { name: "Parachute", image: "/images/black-display.jpeg", href: "/category/parachute" },
    { name: "Comando Covers", image: "/images/comando-black.jpeg", href: "/category/Comando%20Covers" },
    { name: "Ladies Rain Suit", image: "/images/Ladies-Rainsuit-Skyblue.jpeg", href: "/category/Rain%20Coat" },
    { name: "Rain Suites", image: "/images/rain-suite-blue2.png", href: "/category/Rain%20Suites" },
    { name: "Japani Rexine", image: "/images/japani-rexine-gray.jpeg", href: "/category/Japani%20Rexine" },
    { name: "Shawls", image: "/images/shallhalfwhite.jpeg", href: "/category/Shawls" },
    { name: "Rexine", image: "/rexine.png", href: "/category/Rexine" },
  ]

  return (
    <div className="bg-cream text-navy">
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">The atelier</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Shop by line</h2>
          </div>
          <Link href="/products" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy underline decoration-gold underline-offset-8">
            View full catalogue
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {categories.map((cat, index) => (
            <Link
              key={cat.name}
              href={cat.href}
              className={`group relative overflow-hidden ${index === 0 ? "md:col-span-2 md:row-span-2 min-h-64" : "min-h-40"}`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-xl text-cream md:text-2xl">{cat.name}</p>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-gold/30 bg-white/40 py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">House essentials</p>
            <h2 className="mt-2 font-display text-4xl">{Products.length} pieces in residence</h2>
          </div>

          <div className="space-y-16">
            {productGroups.map((group) => (
              <div key={group.category}>
                <div className="mb-6 flex items-end justify-between border-l-2 border-gold pl-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">{group.category}</p>
                    <h3 className="font-display text-3xl">{group.products.length} available</h3>
                  </div>
                  <Link
                    href={`/category/${encodeURIComponent(group.category)}`}
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] hover:text-gold"
                  >
                    View line
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {group.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-navy px-8 py-20 md:px-16">
          <div className="pointer-events-none absolute inset-3 border border-gold/50" />
          <img src="/newarrival.png" alt="Winter collection" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="relative z-10 max-w-lg">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Seasonal edit</p>
            <h3 className="mt-4 font-display text-5xl text-cream md:text-6xl">Winter edition</h3>
            <p className="mt-5 text-cream/70">
              Artisan finishes with weather-ready materials, now in the AKY Collections house.
            </p>
            <Link
              href="/category/parachute"
              className="mt-8 inline-block bg-gold px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy hover:bg-cream"
            >
              Open the edit
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-3 md:divide-x md:divide-gold/40">
          {[
            { title: "Delivery", desc: "Nationwide logistics so every parcel arrives intact." },
            { title: "Quality", desc: "Rexine and parachute fabrics tested for harsh weather." },
            { title: "Support", desc: "A dedicated desk for fit, colour, and order care." },
          ].map((item) => (
            <div key={item.title} className="px-2 text-center md:px-6">
              <h3 className="font-display text-2xl text-navy">{item.title}</h3>
              <div className="mx-auto my-3 h-px w-12 bg-gold" />
              <p className="text-sm leading-6 text-navy/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
