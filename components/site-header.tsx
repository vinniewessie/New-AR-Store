"use client"

import { useStore } from "@/lib/store-context"
import { Menu, ShoppingBag, User } from "lucide-react"

export function SiteHeader() {
  const { setSidebarOpen, setCartOpen, cartItemCount } = useStore()

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-neutral-800/50 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl font-bold tracking-tight text-white">
          EDGARS <span className="text-[#ff3366]">AR</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Collection", href: "#products" },
            { label: "Store Tour", href: "#tour" },
            { label: "Try-On", href: "#tryon" },
            { label: "Payments", href: "#payment" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/auth/login"
            className="hidden md:flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
            aria-label="Login"
          >
            <User className="h-5 w-5" />
          </a>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#ff3366] text-[10px] font-bold text-white">
                {cartItemCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
