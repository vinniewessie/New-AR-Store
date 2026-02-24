"use client"

import { useState } from "react"
import Image from "next/image"
import { useStore } from "@/lib/store-context"
import { products } from "@/lib/products"
import { ShoppingBag, Box } from "lucide-react"

const filters = [
  { key: "all", label: "All Items" },
  { key: "men", label: "Men" },
  { key: "women", label: "Women" },
  { key: "accessories", label: "Accessories" },
]

export function ProductGrid() {
  const { addToCart, setArOpen, setArProduct } = useStore()
  const [activeFilter, setActiveFilter] = useState("all")

  const filtered = activeFilter === "all" ? products : products.filter((p) => p.category === activeFilter)

  const handleTryAR = (product: (typeof products)[0]) => {
    setArProduct(product)
    setArOpen(true)
  }

  return (
    <section id="products" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-serif text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
          Featured Collection
        </h2>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`rounded-full border px-6 py-3 text-sm font-medium transition-all ${
                activeFilter === f.key
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl bg-background shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.arEnabled && (
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background">
                    <Box className="h-3.5 w-3.5" />
                    AR
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-serif text-base font-semibold leading-snug text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 text-xl font-bold text-foreground">${product.price.toFixed(2)}</p>
                <div className="mt-4 flex gap-2.5">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/80"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </button>
                  {product.arEnabled && (
                    <button
                      onClick={() => handleTryAR(product)}
                      className="flex items-center justify-center gap-2 rounded-lg border-2 border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground hover:bg-secondary"
                    >
                      <Box className="h-4 w-4" />
                      AR
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
