"use client"

import { useStore } from "@/lib/store-context"
import { Home, Shirt, Box, CreditCard, Eye, Sparkles, X } from "lucide-react"

const navItems = [
  { label: "Home", icon: Home, href: "#" },
  { label: "Shop Collection", icon: Shirt, href: "#products" },
  { label: "3D Try-On", icon: Box, href: "#viewer" },
  { label: "Payment", icon: CreditCard, href: "#payment" },
]

export function SidebarNav() {
  const { sidebarOpen, setSidebarOpen } = useStore()

  const handleNavClick = (href: string) => {
    setSidebarOpen(false)
    if (href.startsWith("#") && href.length > 1) {
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 300)
    }
  }

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      <nav
        className={`fixed left-0 top-0 z-[1000] flex h-full w-72 flex-col bg-neutral-900 border-r border-neutral-800 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between border-b border-neutral-800 px-6 py-5">
          <span className="font-serif text-xl font-bold text-white">
            EDGARS <span className="text-[#ff3366]">AR</span>
          </span>
          <button onClick={() => setSidebarOpen(false)} className="text-neutral-500 hover:text-white transition-colors" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 py-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="flex w-full items-center gap-4 px-6 py-3.5 text-left text-neutral-400 transition-all hover:bg-neutral-800 hover:text-white"
            >
              <item.icon className="h-5 w-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}

          <div className="mx-6 my-4 border-t border-neutral-800" />

          <button
            onClick={() => { setSidebarOpen(false); setTimeout(() => document.querySelector("#tryon")?.scrollIntoView({ behavior: "smooth" }), 300) }}
            className="flex w-full items-center gap-4 px-6 py-3.5 text-left text-neutral-400 transition-all hover:bg-neutral-800 hover:text-white"
          >
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium">Virtual Try-On</span>
          </button>
          <button
            onClick={() => { setSidebarOpen(false); setTimeout(() => document.querySelector("#tour")?.scrollIntoView({ behavior: "smooth" }), 300) }}
            className="flex w-full items-center gap-4 px-6 py-3.5 text-left text-neutral-400 transition-all hover:bg-neutral-800 hover:text-white"
          >
            <Eye className="h-5 w-5" />
            <span className="text-sm font-medium">360 Store Tour</span>
          </button>
        </div>

        <div className="border-t border-neutral-800 px-6 py-5">
          <a href="/auth/login" className="block text-xs text-neutral-600 hover:text-neutral-400 transition-colors">
            Admin Portal
          </a>
          <p className="mt-2 text-[10px] text-neutral-700">2026 Edgars AR Store</p>
        </div>
      </nav>
    </>
  )
}
