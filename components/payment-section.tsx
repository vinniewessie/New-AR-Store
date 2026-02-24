"use client"

import { useState } from "react"
import { paymentMethods } from "@/lib/products"
import { Smartphone, CreditCard, Wallet, Building2 } from "lucide-react"

const iconMap: Record<string, typeof Smartphone> = {
  Smartphone,
  CreditCard,
  Wallet,
  Building2,
}

export function PaymentSection() {
  const [activeMethod, setActiveMethod] = useState("ecocash")

  return (
    <section id="payment" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center font-serif text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
          Secure Payment Options
        </h2>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                i === 0 ? "scale-125 bg-rose" : "bg-foreground/10"
              }`}
            />
          ))}
        </div>

        {/* Payment Methods */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {paymentMethods.map((method) => {
            const Icon = iconMap[method.icon]
            return (
              <button
                key={method.id}
                onClick={() => setActiveMethod(method.id)}
                className={`flex flex-col items-center gap-3 rounded-2xl p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg ${
                  activeMethod === method.id
                    ? "border-2 border-rose bg-rose-light shadow-md"
                    : "border border-border bg-background shadow-sm"
                }`}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full text-primary-foreground shadow-md"
                  style={{ backgroundColor: method.color }}
                >
                  {Icon && <Icon className="h-6 w-6" />}
                </div>
                <h4 className="text-sm font-bold text-foreground">{method.name}</h4>
                <p className="text-xs text-muted-foreground">{method.description}</p>
              </button>
            )
          })}
        </div>

        {/* Payment Simulation Panels */}
        <div className="mt-8">
          {activeMethod === "ecocash" && <EcoCashPanel />}
          {activeMethod === "visa" && <VisaPanel />}
          {activeMethod === "zimswitch" && <ZimSwitchPanel />}
          {activeMethod === "bank" && <BankPanel />}
        </div>
      </div>
    </section>
  )
}

function EcoCashPanel() {
  return (
    <div className="animate-in fade-in rounded-2xl bg-background p-8 shadow-sm">
      <div className="flex items-center gap-5 border-b border-border pb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full text-primary-foreground shadow-md" style={{ backgroundColor: "#00A859" }}>
          <Smartphone className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-foreground">EcoCash Payment</h3>
          <p className="text-sm text-muted-foreground">{"Zimbabwe's leading mobile money platform"}</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <Step num={1} title="Initiate Payment" desc="You'll receive a payment request on your mobile phone from merchant code: EDGARSAR" />
        <Step num={2} title="Authorize Payment" desc="Enter your EcoCash PIN on your phone to authorize the transaction" />
        <Step num={3} title="Confirm Payment" desc="You'll receive a confirmation SMS for your records with transaction reference" />
      </div>

      <div className="my-5 rounded-lg bg-foreground px-5 py-4 text-center font-mono text-lg tracking-wider text-primary-foreground">
        {"*151*1*1*EDGARSAR*249.99#"}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground">Your EcoCash Number</label>
        <input
          type="text"
          defaultValue="077 123 4567"
          className="w-full rounded-lg border-2 border-border bg-background px-4 py-3.5 text-foreground transition-colors focus:border-rose focus:outline-none"
        />
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-lg bg-rose py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30">
        <Smartphone className="h-5 w-5" />
        Pay with EcoCash
      </button>
    </div>
  )
}

function VisaPanel() {
  return (
    <div className="animate-in fade-in rounded-2xl bg-background p-8 shadow-sm">
      <div className="flex items-center gap-5 border-b border-border pb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full text-primary-foreground shadow-md" style={{ backgroundColor: "#1a1f71" }}>
          <CreditCard className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-foreground">VISA Card Payment</h3>
          <p className="text-sm text-muted-foreground">International card payment processed locally</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Card Number</label>
          <input type="text" defaultValue="4111 1111 1111 1111" className="w-full rounded-lg border-2 border-border bg-background px-4 py-3.5 text-foreground transition-colors focus:border-rose focus:outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">Expiry Date</label>
            <input type="text" defaultValue="12/25" className="w-full rounded-lg border-2 border-border bg-background px-4 py-3.5 text-foreground transition-colors focus:border-rose focus:outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">CVV</label>
            <input type="text" defaultValue="123" className="w-full rounded-lg border-2 border-border bg-background px-4 py-3.5 text-foreground transition-colors focus:border-rose focus:outline-none" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Name on Card</label>
          <input type="text" defaultValue="Tendai Moyo" className="w-full rounded-lg border-2 border-border bg-background px-4 py-3.5 text-foreground transition-colors focus:border-rose focus:outline-none" />
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-lg bg-rose py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30">
        <CreditCard className="h-5 w-5" />
        Pay with VISA
      </button>
    </div>
  )
}

function ZimSwitchPanel() {
  return (
    <div className="animate-in fade-in rounded-2xl bg-background p-8 shadow-sm">
      <div className="flex items-center gap-5 border-b border-border pb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full text-primary-foreground shadow-md" style={{ backgroundColor: "#0033A0" }}>
          <Wallet className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-foreground">ZimSwitch Payment</h3>
          <p className="text-sm text-muted-foreground">Local debit/ATM card payments</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <Step num={1} title="Insert Card" desc="Insert your ZimSwitch card into the card reader" />
        <Step num={2} title="Enter PIN" desc="Enter your 4-digit PIN on the secure PIN pad" />
        <Step num={3} title="Confirm Amount" desc="Confirm the transaction amount of $249.99 on the screen" />

        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">Enter PIN</label>
          <input type="password" defaultValue="1234" maxLength={4} className="w-full rounded-lg border-2 border-border bg-background px-4 py-3.5 text-foreground transition-colors focus:border-rose focus:outline-none" />
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-lg bg-rose py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30">
        <Wallet className="h-5 w-5" />
        Pay with ZimSwitch
      </button>
    </div>
  )
}

function BankPanel() {
  return (
    <div className="animate-in fade-in rounded-2xl bg-background p-8 shadow-sm">
      <div className="flex items-center gap-5 border-b border-border pb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full text-primary-foreground shadow-md" style={{ backgroundColor: "#0F4C81" }}>
          <Building2 className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-foreground">Bank Transfer (CABS/OMARI)</h3>
          <p className="text-sm text-muted-foreground">Direct bank transfer to our account</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <Step num={1} title="Bank Details" desc="Use these details to make a transfer from your bank account" />

        <div className="grid gap-3">
          <ReadOnlyField label="Bank Name" value="CABS" />
          <ReadOnlyField label="Account Name" value="EDGARS AR STORE Pvt Ltd" />
          <ReadOnlyField label="Account Number" value="1122334455" />
          <ReadOnlyField label="Branch" value="Harare Main" />
          <ReadOnlyField label="Reference" value="EDGARSAR-001" />
          <ReadOnlyField label="Amount" value="$249.99" />
        </div>

        <Step num={2} title="Make Transfer" desc="Log into your bank's internet banking or mobile app and make a transfer using the details above" />
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-lg bg-rose py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30">
        <Building2 className="h-5 w-5" />
        Pay via Bank Transfer
      </button>
    </div>
  )
}

function Step({ num, title, desc }: { num: number; title: string; desc: string }) {
  return (
    <div className="rounded-lg border-l-4 border-rose bg-secondary/50 p-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose text-xs font-bold text-accent-foreground">
          {num}
        </span>
        <span className="font-semibold text-foreground">{title}</span>
      </div>
      <p className="ml-8 mt-1 text-sm text-muted-foreground">{desc}</p>
    </div>
  )
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold text-muted-foreground">{label}</label>
      <input
        type="text"
        value={value}
        readOnly
        className="w-full rounded-lg border-2 border-border bg-secondary px-4 py-3 text-sm text-foreground"
      />
    </div>
  )
}
