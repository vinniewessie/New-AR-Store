"use client"

import { useStore } from "@/lib/store-context"
import Image from "next/image"
import { X, Plus, Minus, Trash2, Lock } from "lucide-react"

export function CartModal() {
  const {
    cartOpen, setCartOpen, cart, updateQuantity, removeFromCart,
    cartSubtotal, cartTax, cartShipping, cartTotal, setCheckoutOpen,
  } = useStore()

  if (!cartOpen) return null

  const handleCheckout = () => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-foreground/50 p-5">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-background p-8 shadow-2xl animate-in fade-in zoom-in-95 md:p-10">
        <button
          onClick={() => setCartOpen(false)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Close cart"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-serif text-2xl font-extrabold text-foreground md:text-3xl">Your Shopping Bag</h2>

        {/* Items */}
        <div className="mt-8">
          {cart.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-5 border-b border-border py-6 last:border-b-0">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{item.name}</h4>
                  <p className="mt-1 text-lg font-bold text-foreground">
                    ${item.price.toFixed(2)} x {item.quantity}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Color: {item.selectedColor} | Size: {item.selectedSize}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-foreground hover:text-background"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-5 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-foreground hover:text-background"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-rose transition-transform hover:scale-110"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div className="mt-6 border-t-2 border-border pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">${cartShipping.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Tax (15.5%)</span>
              <span className="font-medium">${cartTax.toFixed(2)}</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-border pt-4 font-serif text-2xl font-extrabold text-foreground">
              <span>Total (USD)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-rose px-8 py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30"
            >
              <Lock className="h-5 w-5" />
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
