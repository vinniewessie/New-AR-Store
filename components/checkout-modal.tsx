"use client"

import { useState } from "react"
import { useStore, type ReceiptData } from "@/lib/store-context"
import { paymentMethods } from "@/lib/products"
import { X, Smartphone, CreditCard, Wallet, Building2, Loader2 } from "lucide-react"

const iconMap: Record<string, typeof Smartphone> = {
  Smartphone,
  CreditCard,
  Wallet,
  Building2,
}

export function CheckoutModal() {
  const {
    checkoutOpen, setCheckoutOpen, cart, cartSubtotal, cartTax, cartShipping, cartTotal,
    cartItemCount, setReceiptOpen, setReceiptData, clearCart, showNotification,
  } = useStore()
  const [activeMethod, setActiveMethod] = useState("ecocash")
  const [processing, setProcessing] = useState(false)

  if (!checkoutOpen) return null

  const methodNames: Record<string, string> = {
    ecocash: "EcoCash",
    visa: "VISA",
    zimswitch: "ZimSwitch",
    bank: "Bank Transfer (CABS)",
  }

  const handlePay = () => {
    setProcessing(true)
    showNotification(`Processing ${methodNames[activeMethod]} payment...`, "info")

    setTimeout(() => {
      setProcessing(false)
      showNotification("Payment confirmed! Transaction successful.", "success")

      const receipt: ReceiptData = {
        receiptNumber: `EDGARS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
        }),
        paymentMethod: methodNames[activeMethod],
        items: [...cart],
        subtotal: cartSubtotal,
        tax: cartTax,
        shipping: cartShipping,
        total: cartTotal,
      }

      setReceiptData(receipt)
      setCheckoutOpen(false)
      setReceiptOpen(true)
      clearCart()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-foreground/50 p-5">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-background p-8 shadow-2xl animate-in fade-in zoom-in-95 md:p-10">
        <button
          onClick={() => setCheckoutOpen(false)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Close checkout"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-serif text-2xl font-extrabold text-foreground md:text-3xl">Checkout</h2>

        {/* Order Summary */}
        <div className="mt-8 rounded-xl bg-secondary p-6">
          <h3 className="font-serif text-lg font-bold text-foreground">Order Summary</h3>
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-muted-foreground">Items ({cartItemCount})</span>
            <span className="font-medium">${cartSubtotal.toFixed(2)}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-serif text-xl font-extrabold text-foreground">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-8">
          <h3 className="font-serif text-lg font-bold text-foreground">Select Payment Method</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {paymentMethods.map((method) => {
              const Icon = iconMap[method.icon]
              return (
                <button
                  key={method.id}
                  onClick={() => setActiveMethod(method.id)}
                  className={`flex flex-col items-center gap-2 rounded-xl p-4 text-center transition-all ${
                    activeMethod === method.id
                      ? "border-2 border-rose bg-rose-light"
                      : "border border-border bg-background hover:border-foreground"
                  }`}
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-primary-foreground"
                    style={{ backgroundColor: method.color }}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>
                  <span className="text-xs font-bold text-foreground">{method.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Pay Button */}
        <button
          onClick={handlePay}
          disabled={processing || cart.length === 0}
          className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-rose py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>Pay ${cartTotal.toFixed(2)} with {methodNames[activeMethod]}</>
          )}
        </button>
      </div>
    </div>
  )
}
