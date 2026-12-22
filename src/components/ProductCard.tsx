"use client"

import { useCart } from "@/lib/use-cart"
import { useCartUI } from "@/lib/use-cart-ui"
import { colorMap } from "@/lib/color-map"
import { isRainSuitProduct } from "@/lib/rain-suit"
import { formatPrice } from "@/lib/format-price"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Product } from "@/types/product"
import { Eye, ShoppingBag, Truck } from "lucide-react"
import type { MouseEvent } from "react"
import { buildTikTokProductParams, trackTikTokEvent } from "@/lib/tiktok"

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart()
  const { openCart } = useCartUI()
  const router = useRouter()

  const defaultColor =
    product.colors.find((c) => c.default)?.name || product.colors[0]?.name || ""
  const isRainSuit = isRainSuitProduct(product)
  const defaultSize = isRainSuit ? "Medium" : undefined

  const handleAddToCart = (e: MouseEvent) => {
    e.stopPropagation()
    addToCart({
      ...product,
      quantity: 1,
      color: defaultColor,
      ...(defaultSize && { size: defaultSize }),
    })
    trackTikTokEvent("AddToCart", buildTikTokProductParams(product))
    openCart()
  }

  const handleBuyNow = (e: MouseEvent) => {
    e.stopPropagation()
    addToCart({
      ...product,
      quantity: 1,
      color: defaultColor,
      ...(defaultSize && { size: defaultSize }),
    })
    trackTikTokEvent("InitiateCheckout", buildTikTokProductParams(product))
    router.push("/checkout")
  }

  const handleViewProduct = () => {
    router.push(`/products/${product.id}`)
  }

  const visibleColors = product.colors.slice(0, 5)
  const extraColorCount = Math.max(product.colors.length - visibleColors.length, 0)
  const isCarCover = Boolean(product.uncoveredImage && product.carDetails)
  const cardImage = product.cardImage || product.image

  return (
    <div
      onClick={handleViewProduct}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gold/25 bg-white shadow-[0_5px_24px_rgba(11,29,54,0.035)] transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_18px_42px_rgba(11,29,54,0.12)]"
    >
      <div
        className={
          isCarCover
            ? "relative w-full overflow-hidden bg-cream"
            : "relative aspect-[4/5] w-full overflow-hidden bg-cream"
        }
      >
        {isCarCover ? (
          <Image
            src={cardImage}
            alt={product.name}
            width={1200}
            height={900}
            className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        )}

        <div className="absolute left-0 top-4 bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          {product.category}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            handleViewProduct()
          }}
          aria-label={`View ${product.name}`}
          className="absolute right-3 top-3 grid size-9 place-items-center border border-gold/50 bg-white/90 text-navy opacity-100 transition hover:bg-navy hover:text-gold sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Eye className="size-4" />
        </button>

        {!isCarCover && (
          <div className="absolute inset-x-0 bottom-0 hidden translate-y-4 bg-navy/90 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
            <div className="flex gap-2">
              <Button
                onClick={handleAddToCart}
                size="sm"
                className="h-10 flex-1 rounded-none bg-gold text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:bg-cream"
              >
                <ShoppingBag className="size-4" />
                Add
              </Button>
              <Button
                onClick={handleBuyNow}
                size="sm"
                variant="outline"
                className="h-10 flex-1 rounded-none border-gold bg-transparent text-xs font-semibold uppercase tracking-[0.12em] text-cream hover:bg-gold hover:text-navy"
              >
                Buy
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate font-display text-xl text-navy">
              {product.name}
            </h2>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-navy/60">
              <Truck className="size-3.5 text-gold" />
              Complimentary delivery
            </div>
          </div>
          <p className="shrink-0 font-display text-lg text-gold">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-gold/20 pt-3">
          <div className="flex items-center -space-x-1">
            {visibleColors.map((color) => (
              <span
                key={`${product.id}-${color.name}`}
                title={color.name}
                className="size-5 rounded-full border-2 border-white shadow ring-1 ring-gold/40"
                style={{ backgroundColor: colorMap[color.name] || "#e5e7eb" }}
              />
            ))}
            {extraColorCount > 0 && (
              <span className="ml-2 text-xs text-navy/50">+{extraColorCount}</span>
            )}
          </div>
          <span className="text-xs text-navy/50">{product.colors.length} colours</span>
        </div>

        <div className={isCarCover ? "mt-4 grid grid-cols-2 gap-2" : "mt-4 grid grid-cols-2 gap-2 sm:hidden"}>
          <Button
            onClick={handleAddToCart}
            className="h-11 w-full rounded-none bg-navy px-3 text-xs font-semibold uppercase tracking-wider text-cream hover:bg-navy/90"
          >
            <ShoppingBag className="size-4" />
            Add
          </Button>
          <Button
            onClick={handleBuyNow}
            variant="outline"
            className="h-11 w-full rounded-none border-gold px-3 text-xs font-semibold uppercase tracking-wider text-navy hover:bg-gold"
          >
            Buy now
          </Button>
        </div>
      </div>
    </div>
  )
}
