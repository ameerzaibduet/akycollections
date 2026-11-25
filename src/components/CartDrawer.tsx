"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { useCart } from "@/lib/use-cart"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Minus, Plus, Trash2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { buildTikTokCartParams, trackTikTokEvent } from "@/lib/tiktok"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function CartDrawer({ open, onOpenChange }: Props) {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } = useCart()
  const router = useRouter()
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => setHydrated(true), [])
  if (!hydrated) return null

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-navy/50" />
        <Dialog.Content className="fixed right-0 top-0 z-50 h-full w-[400px] overflow-y-auto border-l border-gold/40 bg-cream p-6">
          <div className="mb-6 flex items-center justify-between">
            <Dialog.Title className="font-display text-3xl text-navy">Your bag</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close cart">
                <X className="h-5 w-5 text-navy hover:text-gold" />
              </button>
            </Dialog.Close>
          </div>

          {cart.length === 0 ? (
            <p className="text-navy/60">Your bag is empty.</p>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.color}-${item.size ?? ""}`} className="flex items-center gap-4 border-b border-gold/20 pb-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-navy">{item.name}</p>
                      <p className="text-sm text-gold">PKR {item.price}</p>
                      {item.color && (
                        <p className="mt-1 text-xs capitalize text-navy/50">Colour: {item.color}</p>
                      )}
                      {item.size && (
                        <p className="mt-1 text-xs text-navy/50">Size: {item.size}</p>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => decreaseQuantity(item.id, item.color, item.size)}
                          className={cn(
                            "grid h-8 w-8 place-items-center border border-navy/20 hover:border-gold",
                            item.quantity <= 1 && "cursor-not-allowed opacity-50"
                          )}
                          disabled={item.quantity <= 1}
                          title="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[20px] text-center">{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id, item.color, item.size)}
                          className="grid h-8 w-8 place-items-center border border-navy/20 hover:border-gold"
                          title="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id, item.color, item.size)}>
                      <Trash2 className="h-4 w-4 text-navy/40 hover:text-red-600" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-gold/30 pt-4">
                <div className="mb-4 flex justify-between font-display text-xl">
                  <span>Total</span>
                  <span className="text-gold">PKR {total}</span>
                </div>
                <Button
                  className="w-full rounded-none bg-navy text-cream hover:bg-gold hover:text-navy"
                  onClick={() => {
                    trackTikTokEvent("InitiateCheckout", buildTikTokCartParams(cart))
                    onOpenChange(false)
                    setTimeout(() => router.push("/checkout"), 50)
                  }}
                >
                  Proceed to checkout
                </Button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
