"use client"

import { useCart } from "@/lib/use-cart"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { buildTikTokCartParams, trackTikTokEvent } from "@/lib/tiktok"
import Image from "next/image"

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart()
  const router = useRouter()
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
  }, [])

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (!hydrated) return null

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 bg-cream min-h-screen">
      <h1 className="font-display text-4xl text-navy mb-6">Your bag</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.color}-${item.size ?? ""}`}
                className="flex items-center gap-6 border-b pb-4"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={96}
                  height={96}
                  unoptimized
                  className="h-24 w-24 rounded object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-600">PKR {item.price}</p>
                  {item.color && (
                    <p className="text-sm text-gray-500 capitalize">Color: {item.color}</p>
                  )}
                  {item.size && (
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                  )}

                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => decreaseQuantity(item.id, item.color, item.size)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id, item.color, item.size)}
                      className="px-3 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFromCart(item.id, item.color, item.size)}
                  title="Remove"
                >
                  🗑️
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t pt-4">
            <div className="flex justify-between text-xl font-semibold">
              <span>Total:</span>
              <span>PKR {total}</span>
            </div>

            <div className="mt-6 flex gap-4">
              <Button
                className="w-full"
                onClick={() => {
                  trackTikTokEvent("InitiateCheckout", buildTikTokCartParams(cart))
                  router.push("/checkout")
                }}
              >
                Go to Checkout
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={clearCart}
              >
                Clear Cart
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
