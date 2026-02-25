"use client"

import { wallets, banks } from "@/lib/products"
import { Shield, Smartphone, Building2 } from "lucide-react"
import Image from "next/image"

export function PaymentSection() {
  return (
    <section id="payment" className="bg-neutral-950 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#ff3366]/10 px-4 py-2 rounded-full mb-4">
            <Shield className="w-4 h-4 text-[#ff3366]" />
            <span className="text-xs font-medium text-[#ff3366] uppercase tracking-wider">Secure Payments</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-white tracking-tight text-balance md:text-5xl">
            Payment Options
          </h2>
          <p className="mt-4 text-neutral-400 max-w-lg mx-auto">
            Pay your way with Zimbabwe&apos;s most trusted mobile wallets and banks
          </p>
        </div>

        {/* Mobile Wallets */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Mobile Wallets</h3>
              <p className="text-xs text-neutral-500">Instant mobile money payments</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {wallets.map((w) => (
              <div
                key={w.id}
                className="group relative bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center transition-all hover:border-neutral-600 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/50 cursor-pointer"
              >
                <div className="relative w-20 h-20 mx-auto mb-4 rounded-2xl overflow-hidden shadow-lg ring-2 ring-white/5 transition-transform group-hover:scale-105">
                  <Image src={w.logo} alt={w.name} fill className="object-cover" sizes="80px" />
                </div>
                <h4 className="text-sm font-bold text-white mb-0.5">{w.name}</h4>
                <p className="text-[11px] text-neutral-500">{w.description}</p>
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" style={{ boxShadow: `inset 0 0 0 1px ${w.color}30` }} />
              </div>
            ))}
          </div>
        </div>

        {/* Banks */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Zimbabwe Banks</h3>
              <p className="text-xs text-neutral-500">Direct bank transfers</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {banks.map((b) => (
              <div
                key={b.id}
                className="group bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex items-center gap-3.5 transition-all hover:border-neutral-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 cursor-pointer"
              >
                <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 shadow-md ring-1 ring-white/5 transition-transform group-hover:scale-105">
                  <Image src={b.logo} alt={b.name} fill className="object-cover" sizes="48px" />
                </div>
                <p className="text-sm font-medium text-white group-hover:text-neutral-200 transition-colors">{b.name}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-neutral-600 mt-10">
          All payments are encrypted and processed securely. We do not store card details.
        </p>
      </div>
    </section>
  )
}
