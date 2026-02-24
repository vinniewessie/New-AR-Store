"use client"

import { useStore } from "@/lib/store-context"
import { X, Printer, Download } from "lucide-react"

export function ReceiptModal() {
  const { receiptOpen, setReceiptOpen, receiptData } = useStore()

  if (!receiptOpen || !receiptData) return null

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-foreground/50 p-5">
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-background p-8 shadow-2xl animate-in fade-in zoom-in-95 md:p-10">
        <button
          onClick={() => setReceiptOpen(false)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Close receipt"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="font-serif text-2xl font-extrabold text-foreground md:text-3xl">Payment Successful!</h2>

        {/* Receipt */}
        <div className="mt-8 rounded-2xl bg-background p-6 shadow-sm ring-1 ring-border">
          {/* Header */}
          <div className="border-b-2 border-dashed border-border pb-6 text-center">
            <h3 className="font-serif text-xl font-extrabold text-foreground">EDGARS AR STORE</h3>
            <p className="mt-1 text-sm text-muted-foreground">Premium Fashion AR Experience</p>
            <p className="text-xs text-muted-foreground">123 Samora Machel Ave, Harare</p>
            <p className="text-xs text-muted-foreground">+263 77 123 4567 | info@edgarsar.co.zw</p>
          </div>

          {/* Details */}
          <div className="mt-6 space-y-3">
            <ReceiptRow label="Receipt No:" value={receiptData.receiptNumber} />
            <ReceiptRow label="Date:" value={receiptData.date} />
            <ReceiptRow label="Payment Method:" value={receiptData.paymentMethod} />
          </div>

          <div className="my-5 border-t-2 border-dashed border-border" />

          {/* Items */}
          <div className="space-y-3">
            {receiptData.items.map((item) => (
              <ReceiptRow
                key={item.id}
                label={`${item.name} (${item.quantity} x $${item.price.toFixed(2)})`}
                value={`$${(item.price * item.quantity).toFixed(2)}`}
              />
            ))}
          </div>

          <div className="my-5 border-t-2 border-dashed border-border" />

          {/* Totals */}
          <div className="space-y-3">
            <ReceiptRow label="Subtotal:" value={`$${receiptData.subtotal.toFixed(2)}`} />
            <ReceiptRow label="Shipping:" value={`$${receiptData.shipping.toFixed(2)}`} />
            <ReceiptRow label="Tax (15.5%):" value={`$${receiptData.tax.toFixed(2)}`} />
            <div className="flex items-center justify-between border-t-2 border-foreground pt-3 font-serif text-xl font-extrabold text-foreground">
              <span>Total:</span>
              <span>${receiptData.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 border-t-2 border-dashed border-border pt-5 text-center">
            <p className="text-sm text-muted-foreground">Thank you for shopping with EDGARS AR STORE!</p>
            <p className="mt-1 text-xs text-muted-foreground">Items can be returned within 14 days with original receipt</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => window.print()}
            className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl border-2 border-border bg-transparent px-6 py-3.5 font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground hover:bg-secondary"
          >
            <Printer className="h-5 w-5" />
            Print Receipt
          </button>
          <button
            onClick={() => setReceiptOpen(false)}
            className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-rose px-6 py-3.5 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30"
          >
            <Download className="h-5 w-5" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  )
}
