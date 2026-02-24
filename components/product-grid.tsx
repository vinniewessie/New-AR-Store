"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import useSWR from "swr"
import { useStore, type DBProduct, getTotalStock, getStockForSize } from "@/lib/store-context"
import { ShoppingBag, Box, Package } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const filters = [
  { key: "all", label: "All Items" },
  { key: "men", label: "Men" },
  { key: "women", label: "Women" },
  { key: "accessories", label: "Accessories" },
]

function ProductCard({ product }: { product: DBProduct }) {
  const { addToCart, setArOpen, setArProduct, showNotification } = useStore()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [showSizes, setShowSizes] = useState(false)

  const totalStock = getTotalStock(product)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizes(true)
      showNotification("Please select a size first", "info")
      return
    }
    addToCart(product, selectedSize, product.colors?.[0] || "Default")
    setShowSizes(false)
    setSelectedSize(null)
  }

  const handleTryAR = () => {
    setArProduct(product)
    setArOpen(true)
  }

  return (
    <div className="group overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30">
      <div className="relative h-72 overflow-hidden bg-neutral-800">
        <Image
          src={product.image_url || "/images/product-jacket.jpg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {totalStock <= 5 && totalStock > 0 && (
            <span className="bg-amber-500/90 text-black text-[10px] font-bold px-2.5 py-1 rounded-full">
              Only {totalStock} left
            </span>
          )}
          {totalStock === 0 && (
            <span className="bg-red-500/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              Sold Out
            </span>
          )}
        </div>

        {product.ar_enabled && (
          <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-black">
            <Box className="h-3 w-3" />
            AR
          </div>
        )}

        {/* Stock indicator */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-white/80">
          <Package className="w-3 h-3" />
          <span>{totalStock} in stock</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-serif text-sm font-semibold text-white leading-snug line-clamp-2">
          {product.name}
        </h3>
        <p className="mt-2 text-xl font-bold text-[#ff3366]">${Number(product.price).toFixed(2)}</p>

        {/* Size selector (expandable) */}
        {showSizes && (
          <div className="mt-3 animate-in fade-in slide-in-from-top-2">
            <p className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">Select Size</p>
            <div className="flex flex-wrap gap-1.5">
              {(product.sizes || ["S", "M", "L", "XL"]).map((size: string) => {
                const stock = getStockForSize(product, size)
                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={stock === 0}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      selectedSize === size
                        ? "border-[#ff3366] bg-[#ff3366]/10 text-[#ff3366]"
                        : stock === 0
                          ? "border-neutral-800 text-neutral-700 cursor-not-allowed line-through"
                          : "border-neutral-700 text-neutral-300 hover:border-neutral-500"
                    }`}
                  >
                    {size}
                    {stock > 0 && stock <= 3 && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-500 rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="mt-4 flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={totalStock === 0}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ShoppingBag className="h-4 w-4" />
            {showSizes && selectedSize ? `Add ${selectedSize}` : "Add to Bag"}
          </button>
          {product.ar_enabled && (
            <button
              onClick={handleTryAR}
              className="flex items-center justify-center gap-2 rounded-xl border border-neutral-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-neutral-500 hover:bg-neutral-800"
            >
              <Box className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export function ProductGrid() {
  const [activeFilter, setActiveFilter] = useState("all")
  const { data: products, error, isLoading } = useSWR<DBProduct[]>("/api/products", fetcher, {
    revalidateOnFocus: false,
  })

  const filtered = activeFilter === "all"
    ? products
    : products?.filter((p) => p.category === activeFilter)

  return (
    <section id="products" className="bg-neutral-950 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white text-balance md:text-5xl">
            Featured Collection
          </h2>
          <p className="mt-4 text-neutral-400 max-w-md mx-auto">Curated fashion pieces with real-time stock tracking</p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                activeFilter === f.key
                  ? "bg-white text-black"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {isLoading && (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden animate-pulse">
                <div className="h-72 bg-neutral-800" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-neutral-800 rounded w-3/4" />
                  <div className="h-6 bg-neutral-800 rounded w-1/3" />
                  <div className="h-10 bg-neutral-800 rounded" />
                </div>
              </div>
            ))
          )}

          {error && (
            <div className="col-span-full py-16 text-center">
              <p className="text-neutral-500">Failed to load products</p>
            </div>
          )}

          {filtered?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {!isLoading && !error && filtered?.length === 0 && (
            <div className="col-span-full py-16 text-center">
              <p className="text-neutral-500">No products found in this category</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
