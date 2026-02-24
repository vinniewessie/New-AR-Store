"use client"

import { wallets, banks } from "@/lib/products"
import { MapPin, Phone, Mail } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Shop Collection", href: "#products" },
  { label: "3D Preview", href: "#viewer" },
  { label: "Payment Options", href: "#payment" },
]

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 pb-10 pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white">
              EDGARS <span className="text-[#ff3366]">AR</span> STORE
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              Revolutionizing fashion retail with augmented reality technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-neutral-500 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Partners */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider">Payment Partners</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {wallets.map((w) => (
                <div key={w.id} className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[8px] font-bold" style={{ backgroundColor: w.color }}>
                  {w.initials}
                </div>
              ))}
              {banks.slice(0, 4).map((b) => (
                <div key={b.id} className="w-8 h-8 rounded flex items-center justify-center text-white text-[7px] font-bold" style={{ backgroundColor: b.color }}>
                  {b.initials}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3 text-sm text-neutral-500">
                <MapPin className="h-4 w-4 shrink-0 text-neutral-600" /> Harare, Zimbabwe
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-500">
                <Phone className="h-4 w-4 shrink-0 text-neutral-600" /> +263 77 123 4567
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-500">
                <Mail className="h-4 w-4 shrink-0 text-neutral-600" /> info@edgarsar.co.zw
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-neutral-800 pt-8 text-center text-xs text-neutral-700">
          2026 EDGARS AR STORE. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
