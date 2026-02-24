"use client"

import { MapPin, Phone, Mail } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Shop Collection", href: "#products" },
  { label: "3D Try-On", href: "#viewer" },
  { label: "Payment Options", href: "#payment" },
  { label: "How It Works", href: "#" },
]

const paymentPartners = ["EcoCash", "OneMoney", "ZimSwitch", "VISA", "CABS Bank"]

export function SiteFooter() {
  return (
    <footer className="bg-foreground pb-10 pt-20 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-lg font-bold text-primary-foreground">EDGARS AR STORE</h3>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
              Revolutionizing fashion retail with augmented reality technology.
            </p>
            <div className="mt-6 flex gap-4">
              {["Facebook", "Twitter", "Instagram", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground"
                  aria-label={social}
                >
                  {social.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-primary-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/60 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Partners */}
          <div>
            <h3 className="font-serif text-lg font-bold text-primary-foreground">Payment Partners</h3>
            <ul className="mt-4 space-y-3">
              {paymentPartners.map((partner) => (
                <li key={partner}>
                  <span className="text-sm text-primary-foreground/60">{partner}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-bold text-primary-foreground">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/60">
                <MapPin className="h-4 w-4 shrink-0" /> Harare, Zimbabwe
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/60">
                <Phone className="h-4 w-4 shrink-0" /> +263 77 123 4567
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/60">
                <Mail className="h-4 w-4 shrink-0" /> info@edgarsar.co.zw
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-primary-foreground/10 pt-8 text-center text-xs text-primary-foreground/40">
          2026 EDGARS AR STORE. All rights reserved. | Premium Fashion AR Experience
        </div>
      </div>
    </footer>
  )
}
