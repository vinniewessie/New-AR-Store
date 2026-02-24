"use client"

import { useStore } from "@/lib/store-context"
import { X, Printer, Download, CheckCircle } from "lucide-react"

export function ReceiptModal() {
  const { receiptOpen, setReceiptOpen, receiptData } = useStore()

  if (!receiptOpen || !receiptData) return null

  return (
    <div className="fixed inset-0 z-[1000] bg-black/80 flex items-center justify-center p-4" onClick={() => setReceiptOpen(false)}>
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-neutral-900 border border-neutral-800 p-8 shadow-2xl animate-in fade-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => setReceiptOpen(false)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-800 hover:text-white"
          aria-label="Close receipt"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-white">Payment Successful!</h2>
        </div>

        {/* Receipt */}
        <div className="rounded-xl bg-neutral-800/50 border border-neutral-700 p-6">
          <div className="border-b border-dashed border-neutral-700 pb-5 text-center">
            <h3 className="font-serif text-lg font-bold text-white">EDGARS AR STORE</h3>
            <p className="mt-1 text-xs text-neutral-500">123 Samora Machel Ave, Harare</p>
          </div>

          <div className="mt-5 space-y-2">
            <ReceiptRow label="Receipt No:" value={receiptData.receiptNumber} />
            <ReceiptRow label="Date:" value={receiptData.date} />
            <ReceiptRow label="Payment:" value={receiptData.paymentProvider || receiptData.paymentMethod} />
          </div>

          <div className="my-4 border-t border-dashed border-neutral-700" />

          <div className="space-y-2">
            {receiptData.items.map((item, idx) => (
              <ReceiptRow
                key={`${item.productId}-${item.selectedSize}-${idx}`}
                label={`${item.name} (${item.selectedSize}) x${item.quantity}`}
                value={`$${(item.price * item.quantity).toFixed(2)}`}
              />
            ))}
          </div>

          <div className="my-4 border-t border-dashed border-neutral-700" />

          <div className="space-y-2">
            <ReceiptRow label="Subtotal:" value={`$${receiptData.subtotal.toFixed(2)}`} />
            <ReceiptRow label="Tax (15.5%):" value={`$${receiptData.tax.toFixed(2)}`} />
            <div className="flex items-center justify-between pt-3 border-t border-neutral-700 text-lg font-bold">
              <span className="text-white">Total:</span>
              <span className="text-[#ff3366]">${receiptData.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-5 border-t border-dashed border-neutral-700 pt-4 text-center">
            <p className="text-xs text-neutral-500">Thank you for shopping with Edgars AR Store!</p>
            <p className="mt-1 text-[10px] text-neutral-600">Returns accepted within 14 days with receipt</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-neutral-700 px-6 py-3 font-semibold text-white transition-all hover:bg-neutral-800"
          >
            <Printer className="h-4 w-4" />
            Print
          </button>
          <button
            onClick={() => setReceiptOpen(false)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#ff3366] px-6 py-3 font-semibold text-white transition-all hover:bg-[#ff1a55]"
          >
            <Download className="h-4 w-4" />
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-neutral-400">{label}</span>
      <span className="text-right font-medium text-white">{value}</span>
    </div>
  )
}
