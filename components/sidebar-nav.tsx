"use client"

import { useStore } from "@/lib/store-context"
import { Home, Shirt, Box, CreditCard, User, HelpCircle, Settings, X } from "lucide-react"

const navItems = [
  { label: "Home", icon: Home, href: "#" },
  { label: "Shop Collection", icon: Shirt, href: "#products" },
  { label: "3D Try-On", icon: Box, href: "#viewer" },
  { label: "Payment", icon: CreditCard, href: "#payment" },
  { label: "Account", icon: User, href: "#" },
  { label: "Help Center", icon: HelpCircle, href: "#" },
  { label: "Settings", icon: Settings, href: "#" },
]

export function SidebarNav() {
  const { sidebarOpen, setSidebarOpen } = useStore()

  const handleNavClick = (href: string) => {
    setSidebarOpen(false)
    if (href.startsWith("#") && href.length > 1) {
      const target = document.querySelector(href)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" })
        }, 300)
      }
    }
  }

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-[999] bg-foreground/50 transition-opacity"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed left-0 top-0 z-[1000] flex h-full w-72 flex-col overflow-y-auto bg-background shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between border-b border-border px-6 pb-5 pt-7">
          <span className="font-serif text-xl font-bold text-foreground">Menu</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 py-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="flex w-full items-center gap-4 border-l-[3px] border-transparent px-6 py-4 text-left text-foreground/80 transition-all hover:border-l-rose hover:bg-secondary hover:text-foreground"
            >
              <item.icon className="h-5 w-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t border-border px-6 py-6 text-xs text-muted-foreground">
          <p>2026 EDGARS AR STORE</p>
          <p>Premium Fashion AR Experience</p>
        </div>
      </nav>
    </>
  )
}
