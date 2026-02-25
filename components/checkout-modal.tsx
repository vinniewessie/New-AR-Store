"use client"

import { useState } from "react"
import { useStore } from "@/lib/store-context"
import { wallets, banks } from "@/lib/products"
import { X, ArrowLeft, Banknote, CreditCard, Clock, Smartphone, Building2, Loader2, AlertCircle } from "lucide-react"
import Image from "next/image"

type PaymentType = "cash" | "credit-card" | "credit" | null
type SubMethod = "wallet" | "bank" | null

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
}

function validatePhone(value: string): string | null {
  const digits = value.replace(/\D/g, "")
  if (digits.length === 0) return "Phone number is required"
  if (digits.length < 10) return `${10 - digits.length} more digit${10 - digits.length > 1 ? "s" : ""} needed`
  if (!digits.startsWith("07")) return "Must start with 07"
  return null
}

export function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, cart, cartSubtotal, cartTax, cartTotal, clearCart, setReceiptData, setReceiptOpen } = useStore()
  const [step, setStep] = useState(1)
  const [paymentType, setPaymentType] = useState<PaymentType>(null)
  const [subMethod, setSubMethod] = useState<SubMethod>(null)
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [phoneTouched, setPhoneTouched] = useState(false)

  if (!checkoutOpen) return null

  function reset() {
    setStep(1); setPaymentType(null); setSubMethod(null); setSelectedProvider(null)
    setProcessing(false); setPhoneNumber(""); setPhoneError(null); setPhoneTouched(false)
  }

  function handleClose() { reset(); setCheckoutOpen(false) }

  function selectPaymentType(type: PaymentType) {
    setPaymentType(type)
    if (type === "credit-card") setStep(2)
    else setStep(4)
  }

  function selectSubMethod(method: SubMethod) {
    setSubMethod(method)
    setStep(3)
  }

  function selectProvider(id: string) {
    setSelectedProvider(id)
    setStep(4)
  }

  function goBack() {
    if (step === 4 && subMethod) setStep(3)
    else if (step === 4) setStep(1)
    else if (step === 3) setStep(2)
    else if (step === 2) setStep(1)
    setPhoneError(null); setPhoneTouched(false)
  }

  function handlePhoneChange(value: string) {
    const formatted = formatPhone(value)
    setPhoneNumber(formatted)
    if (phoneTouched) {
      setPhoneError(validatePhone(formatted))
    }
  }

  function handlePhoneBlur() {
    setPhoneTouched(true)
    setPhoneError(validatePhone(phoneNumber))
  }

  async function handlePay() {
    if (subMethod === "wallet") {
      const err = validatePhone(phoneNumber)
      if (err) { setPhoneError(err); setPhoneTouched(true); return }
    }
    setProcessing(true)
    await new Promise((r) => setTimeout(r, 2500))
    const providerName =
      wallets.find((w) => w.id === selectedProvider)?.name ||
      banks.find((b) => b.id === selectedProvider)?.name ||
      (paymentType === "cash" ? "Cash" : "Credit")

    setReceiptData({
      receiptNumber: `EDG-${Date.now().toString(36).toUpperCase()}`,
      date: new Date().toLocaleString(),
      paymentMethod: paymentType || "cash",
      paymentProvider: providerName,
      items: [...cart],
      subtotal: cartSubtotal,
      tax: cartTax,
      total: cartTotal,
    })
    clearCart()
    handleClose()
    setReceiptOpen(true)
  }

  const providerLabel = wallets.find((w) => w.id === selectedProvider)?.name || banks.find((b) => b.id === selectedProvider)?.name || ""
  const selectedWallet = wallets.find((w) => w.id === selectedProvider)
  const selectedBank = banks.find((b) => b.id === selectedProvider)
  const stepProgress = step === 1 ? 1 : step === 2 ? 2 : step === 3 ? 2 : 3

  return (
    <div className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={handleClose}>
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button onClick={goBack} className="text-neutral-500 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="font-serif text-xl font-bold text-white">Checkout</h2>
          </div>
          <button onClick={handleClose} className="text-neutral-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`flex-1 h-1 rounded-full transition-all duration-500 ${stepProgress >= s ? "bg-[#ff3366]" : "bg-neutral-800"}`} />
            ))}
          </div>

          {/* STEP 1: Payment Type */}
          {step === 1 && (
            <div className="space-y-3">
              <p className="text-sm text-neutral-400 mb-4">How would you like to pay?</p>
              {[
                { type: "cash" as const, label: "Cash", desc: "Pay at store pickup", icon: Banknote, color: "#00A859" },
                { type: "credit-card" as const, label: "Credit Card / Mobile", desc: "Wallet or bank transfer", icon: CreditCard, color: "#ff3366" },
                { type: "credit" as const, label: "Buy on Credit", desc: "Pay later in installments", icon: Clock, color: "#3b82f6" },
              ].map((opt) => (
                <button
                  key={opt.type}
                  onClick={() => selectPaymentType(opt.type)}
                  className="w-full flex items-center gap-4 p-4 bg-neutral-800/50 border border-neutral-700 rounded-xl hover:border-[#ff3366]/50 hover:bg-neutral-800 transition-all text-left group"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${opt.color}15` }}>
                    <opt.icon className="w-6 h-6" style={{ color: opt.color }} />
                  </div>
                  <div>
                    <p className="text-white font-medium group-hover:text-[#ff3366] transition-colors">{opt.label}</p>
                    <p className="text-xs text-neutral-500">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* STEP 2: Sub-method (Wallet or Bank) */}
          {step === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-neutral-400 mb-4">Select payment channel</p>
              <button
                onClick={() => selectSubMethod("wallet")}
                className="w-full flex items-center gap-4 p-4 bg-neutral-800/50 border border-neutral-700 rounded-xl hover:border-green-500/50 hover:bg-neutral-800 transition-all text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">Mobile Wallets</p>
                  <div className="flex gap-2 mt-2">
                    {wallets.map((w) => (
                      <div key={w.id} className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-white/10">
                        <Image src={w.logo} alt={w.name} fill className="object-cover" sizes="32px" />
                      </div>
                    ))}
                  </div>
                </div>
              </button>
              <button
                onClick={() => selectSubMethod("bank")}
                className="w-full flex items-center gap-4 p-4 bg-neutral-800/50 border border-neutral-700 rounded-xl hover:border-blue-500/50 hover:bg-neutral-800 transition-all text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">Bank Transfer</p>
                  <div className="flex gap-2 mt-2">
                    {banks.slice(0, 5).map((b) => (
                      <div key={b.id} className="relative w-8 h-8 rounded overflow-hidden ring-1 ring-white/10">
                        <Image src={b.logo} alt={b.name} fill className="object-cover" sizes="32px" />
                      </div>
                    ))}
                    <span className="text-[10px] text-neutral-500 self-center ml-0.5">+3</span>
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* STEP 3: Select specific wallet */}
          {step === 3 && subMethod === "wallet" && (
            <div className="space-y-3">
              <p className="text-sm text-neutral-400 mb-4">Select your mobile wallet</p>
              <div className="grid grid-cols-2 gap-3">
                {wallets.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => selectProvider(w.id)}
                    className={`flex items-center gap-3 p-4 border rounded-xl transition-all text-left ${
                      selectedProvider === w.id
                        ? "border-[#ff3366] bg-[#ff3366]/10"
                        : "border-neutral-700 bg-neutral-800/50 hover:border-neutral-500 hover:bg-neutral-800"
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-md ring-1 ring-white/10">
                      <Image src={w.logo} alt={w.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-white text-sm font-medium truncate">{w.name}</p>
                      <p className="text-[10px] text-neutral-500 truncate">{w.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Select specific bank */}
          {step === 3 && subMethod === "bank" && (
            <div className="space-y-3">
              <p className="text-sm text-neutral-400 mb-4">Select your bank</p>
              <div className="grid grid-cols-2 gap-3">
                {banks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => selectProvider(b.id)}
                    className={`flex items-center gap-3 p-3.5 border rounded-xl transition-all text-left ${
                      selectedProvider === b.id
                        ? "border-[#ff3366] bg-[#ff3366]/10"
                        : "border-neutral-700 bg-neutral-800/50 hover:border-neutral-500 hover:bg-neutral-800"
                    }`}
                  >
                    <div className="relative w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 shadow-md ring-1 ring-white/10">
                      <Image src={b.logo} alt={b.name} fill className="object-cover" sizes="44px" />
                    </div>
                    <p className="text-white text-sm font-medium">{b.name}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Confirm & Pay */}
          {step === 4 && !processing && (
            <div className="space-y-5">
              <p className="text-sm text-neutral-400 mb-2">Confirm your payment</p>

              {/* Selected provider display */}
              {(selectedWallet || selectedBank) && (
                <div className="flex items-center gap-3 p-3 bg-neutral-800/50 border border-neutral-700 rounded-xl">
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden ring-1 ring-white/10 flex-shrink-0">
                    <Image src={(selectedWallet || selectedBank)!.logo} alt={providerLabel} fill className="object-cover" sizes="40px" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{providerLabel}</p>
                    <p className="text-[10px] text-neutral-500">{subMethod === "wallet" ? "Mobile Wallet" : "Bank Transfer"}</p>
                  </div>
                </div>
              )}

              {subMethod === "wallet" && (
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Phone Number</label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-sm font-medium pointer-events-none">+263</div>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      onBlur={handlePhoneBlur}
                      className={`w-full bg-neutral-800 border rounded-lg pl-14 pr-4 py-3 text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                        phoneError && phoneTouched
                          ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                          : phoneNumber.replace(/\D/g, "").length === 10
                          ? "border-green-500 focus:border-green-500 focus:ring-1 focus:ring-green-500"
                          : "border-neutral-700 focus:border-[#ff3366] focus:ring-1 focus:ring-[#ff3366]"
                      }`}
                      placeholder="077 123 4567"
                      maxLength={12}
                    />
                    {phoneNumber.replace(/\D/g, "").length === 10 && (
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    )}
                  </div>
                  {phoneError && phoneTouched && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <p className="text-xs">{phoneError}</p>
                    </div>
                  )}
                  <p className="text-[10px] text-neutral-600 mt-1.5">Enter your 10-digit Zimbabwe mobile number</p>
                </div>
              )}

              {subMethod === "bank" && (
                <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-sm space-y-2">
                  <p className="text-neutral-300 font-medium">Transfer Details</p>
                  <div className="space-y-1 font-mono text-xs">
                    <p className="text-white">Acc Name: Edgars Zimbabwe (Pvt) Ltd</p>
                    <p className="text-neutral-400">Acc No: 1234 5678 9012</p>
                    <p className="text-neutral-400">Reference: {`EDG-${Date.now().toString(36).toUpperCase().slice(0, 6)}`}</p>
                  </div>
                </div>
              )}

              {paymentType === "cash" && !subMethod && (
                <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 text-sm">
                  <p className="text-green-400 font-medium mb-1">Cash Payment</p>
                  <p className="text-neutral-400">Present this order at any Edgars store to pay and collect your items.</p>
                </div>
              )}

              {paymentType === "credit" && !subMethod && (
                <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 text-sm">
                  <p className="text-blue-400 font-medium mb-1">Buy Now, Pay Later</p>
                  <p className="text-neutral-400">3 monthly installments of <span className="text-white font-medium">${(cartTotal / 3).toFixed(2)}</span></p>
                  <p className="text-neutral-600 text-xs mt-2">{"Subject to credit approval. T&Cs apply."}</p>
                </div>
              )}

              {/* Order summary */}
              <div className="border-t border-neutral-800 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-neutral-400">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-neutral-400">
                  <span>Tax (15.5%)</span>
                  <span>${cartTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-white pt-2 border-t border-neutral-800">
                  <span>Total</span>
                  <span className="text-[#ff3366]">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePay}
                disabled={cart.length === 0 || (subMethod === "wallet" && phoneNumber.replace(/\D/g, "").length < 10)}
                className="w-full bg-[#ff3366] hover:bg-[#ff1a55] text-white font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-[#ff3366]/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
              >
                Pay ${cartTotal.toFixed(2)}
              </button>
            </div>
          )}

          {/* Processing */}
          {processing && (
            <div className="text-center py-16">
              <div className="relative w-16 h-16 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-neutral-800" />
                <div className="absolute inset-0 rounded-full border-4 border-[#ff3366] border-t-transparent animate-spin" />
                {(selectedWallet || selectedBank) && (
                  <div className="absolute inset-2 rounded-full overflow-hidden">
                    <Image src={(selectedWallet || selectedBank)!.logo} alt="" fill className="object-cover" sizes="48px" />
                  </div>
                )}
              </div>
              <p className="text-white font-medium text-lg">Processing Payment</p>
              <p className="text-sm text-neutral-500 mt-2">
                {subMethod === "wallet" ? `Sending request to ${providerLabel}...` :
                 subMethod === "bank" ? `Verifying transfer with ${providerLabel}...` :
                 "Please wait while we confirm your transaction"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
