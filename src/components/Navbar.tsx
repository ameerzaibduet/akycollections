"use client"

import Link from "next/link"
import { useCart } from "@/lib/use-cart"
import { useCartUI } from "@/lib/use-cart-ui"
import { useState } from "react"
import { ShoppingBag, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import CartDrawer from "./CartDrawer"

export default function Navbar() {
  const { cart } = useCart()
  const { isCartOpen, openCart, closeCart } = useCartUI()
  const [mobileOpen, setMobileOpen] = useState(false)

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const categories = ["Parachute", "Rexine", "Car Top Cover", "Rain Suites", "Shawls"]

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy text-gold-soft">
        <p className="px-4 py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.28em]">
          Nationwide delivery · Open parcel checking · AKY Collections
        </p>
      </div>

      <div className="border-b border-gold/25 bg-cream/95 shadow-[0_4px_20px_rgba(11,29,54,0.04)] backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3.5 md:px-8">
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy hover:text-gold">
              Home
            </Link>
            <Link href="/products" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy hover:text-gold">
              Shop
            </Link>
            <Link href="/orders" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy hover:text-gold">
              Orders
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="justify-self-start text-navy md:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link href="/" className="flex flex-col items-center text-center">
            <span className="font-display text-3xl font-semibold leading-none tracking-[0.18em] text-navy md:text-4xl">
              AKY
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.42em] text-gold">
              Collections
            </span>
          </Link>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy shadow-sm transition hover:border-gold hover:text-gold"
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline">Bag</span>
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center bg-gold px-1 text-[10px] font-bold text-navy">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-navy-deep"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed left-0 top-0 z-50 flex h-full w-72 flex-col bg-navy p-6 text-cream"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-2xl tracking-[0.2em]">AKY</span>
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X size={20} className="text-gold" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <Link href="/" onClick={() => setMobileOpen(false)} className="border-b border-white/10 py-3 text-sm uppercase tracking-[0.18em]">
                  Home
                </Link>
                <Link href="/products" onClick={() => setMobileOpen(false)} className="border-b border-white/10 py-3 text-sm uppercase tracking-[0.18em]">
                  Shop
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/category/${encodeURIComponent(cat)}`}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/10 py-3 text-sm uppercase tracking-[0.18em] text-gold-soft"
                  >
                    {cat}
                  </Link>
                ))}
                <Link href="/orders" onClick={() => setMobileOpen(false)} className="py-3 text-sm uppercase tracking-[0.18em]">
                  My Orders
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <CartDrawer
        open={isCartOpen}
        onOpenChange={(open) => (open ? openCart() : closeCart())}
      />
    </header>
  )
}
