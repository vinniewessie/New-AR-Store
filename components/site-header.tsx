"use client"

import { useStore } from "@/lib/store-context"
import { Menu, ShoppingBag } from "lucide-react"

export function SiteHeader() {
  const { setSidebarOpen, setCartOpen, cartItemCount } = useStore()

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="font-serif text-2xl font-extrabold tracking-tight text-foreground">
          EDGARS <span className="text-rose">AR</span>
        </a>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose text-xs font-semibold text-accent-foreground">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
