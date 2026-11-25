import Link from "next/link"
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa"
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi"

export default function Footer() {
  return (
    <footer className="bg-navy text-cream/70">
      <div className="gold-rule" />
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-4xl tracking-[0.2em] text-cream">AKY</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.4em] text-gold">Collections</p>
            <p className="mt-5 max-w-sm text-sm leading-7">
              A curated house of premium covers and seasonal wear — built for durability,
              finished with a refined look.
            </p>
            <div className="mt-6 flex gap-3">
              {[FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="grid size-10 place-items-center border border-gold/30 text-gold transition hover:bg-gold hover:text-navy"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/" className="hover:text-gold">Home</Link></li>
              <li><Link href="/products" className="hover:text-gold">Shop</Link></li>
              <li><Link href="/orders" className="hover:text-gold">My Orders</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-gold">Privacy</Link></li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-4 text-sm">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Atelier</h3>
            <p className="flex items-start gap-3">
              <HiOutlinePhone className="mt-0.5 text-gold" />
              0348 3016937
            </p>
            <p className="flex items-start gap-3">
              <HiOutlineMail className="mt-0.5 text-gold" />
              hello@akycollections.com
            </p>
            <p className="flex items-start gap-3">
              <HiOutlineLocationMarker className="mt-0.5 text-gold" />
              Karachi, Pakistan
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-[11px] uppercase tracking-[0.18em] md:flex-row">
          <p>© {new Date().getFullYear()} AKY Collections. All rights reserved.</p>
          <p className="text-gold">Crafted in Pakistan</p>
        </div>
      </div>
    </footer>
  )
}
