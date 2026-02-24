"use client"

import { useStore } from "@/lib/store-context"
import Image from "next/image"
import { X, Plus, Minus, Trash2, Lock, ShoppingBag } from "lucide-react"

export function CartModal() {
  const {
    cartOpen, setCartOpen, cart, updateQuantity, removeFromCart,
    cartSubtotal, cartTax, cartTotal, setCheckoutOpen,
  } = useStore()

  if (!cartOpen) return null

  return (
    <div className="fixed inset-0 z-[1000] bg-black/80 flex items-center justify-center p-4" onClick={() => setCartOpen(false)}>
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-neutral-900 border border-neutral-800 p-8 shadow-2xl animate-in fade-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => setCartOpen(false)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-800 hover:text-white"
          aria-label="Close cart"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-serif text-2xl font-bold text-white">Your Shopping Bag</h2>

        <div className="mt-8">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="w-12 h-12 text-neutral-700 mx-auto mb-3" />
              <p className="text-neutral-500">Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.productId}-${item.selectedSize}`} className="flex items-center gap-5 border-b border-neutral-800 py-6 last:border-b-0">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
                  <Image src={item.image_url || "/images/product-jacket.jpg"} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-white truncate">{item.name}</h4>
                  <p className="mt-1 text-sm font-bold text-[#ff3366]">
                    ${item.price.toFixed(2)} x {item.quantity}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    Color: {item.selectedColor} | Size: {item.selectedSize}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.selectedSize, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-white transition-colors hover:bg-neutral-700"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center font-semibold text-white text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.selectedSize, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-white transition-colors hover:bg-neutral-700"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId, item.selectedSize)}
                    className="text-neutral-600 hover:text-red-400 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="mt-6 border-t border-neutral-800 pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-400">Subtotal</span>
              <span className="font-medium text-white">${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-neutral-400">Tax (15.5%)</span>
              <span className="font-medium text-white">${cartTax.toFixed(2)}</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-neutral-800 pt-4 text-xl font-bold">
              <span className="text-white">Total (USD)</span>
              <span className="text-[#ff3366]">${cartTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}
              className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#ff3366] px-8 py-4 font-semibold text-white transition-all hover:bg-[#ff1a55] hover:shadow-lg hover:shadow-[#ff3366]/20"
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
