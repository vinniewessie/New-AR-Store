"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import Image from "next/image"
import useSWR from "swr"
import { useStore, type DBProduct, getStockForSize } from "@/lib/store-context"
import { ShoppingBag, Box, Package, ChevronLeft, ChevronRight } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function ProductViewer() {
  const { addToCart, setArOpen, setArProduct } = useStore()
  const { data: allProducts } = useSWR<DBProduct[]>("/api/products", fetcher, { revalidateOnFocus: false })

  const viewerProducts = allProducts?.filter((p) => p.ar_enabled).slice(0, 6) || []
  const [currentIdx, setCurrentIdx] = useState(0)
  const currentProduct = viewerProducts[currentIdx] || null
  const [activeColor, setActiveColor] = useState(0)
  const [activeSize, setActiveSize] = useState("")
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const lastPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (currentProduct && !activeSize && currentProduct.sizes?.length) {
      setActiveSize(currentProduct.sizes[0])
    }
  }, [currentProduct, activeSize])

  const handleNav = (dir: number) => {
    const next = (currentIdx + dir + viewerProducts.length) % viewerProducts.length
    setCurrentIdx(next)
    setActiveColor(0)
    setActiveSize("")
    setRotation({ x: 0, y: 0 })
  }

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true)
    lastPos.current = { x: e.clientX, y: e.clientY }
  }, [])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return
    const dx = e.clientX - lastPos.current.x
    const dy = e.clientY - lastPos.current.y
    setRotation((prev) => ({ x: prev.x + dy * 0.5, y: prev.y + dx * 0.5 }))
    lastPos.current = { x: e.clientX, y: e.clientY }
  }, [isDragging])

  const handlePointerUp = useCallback(() => setIsDragging(false), [])

  useEffect(() => {
    const handleUp = () => setIsDragging(false)
    window.addEventListener("pointerup", handleUp)
    return () => window.removeEventListener("pointerup", handleUp)
  }, [])

  if (!currentProduct) {
    return (
      <section id="viewer" className="py-20 md:py-28 bg-black">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-white md:text-5xl">Interactive 3D Preview</h2>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-2xl bg-neutral-900 border border-neutral-800 h-80 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  const colorCodes: Record<string, string> = {
    Black: "#1a1a1a", White: "#f5f5f5", Navy: "#1e3a5f", Charcoal: "#36454f", Brown: "#8B4513",
    Tan: "#d2b48c", Gold: "#FFD700", Silver: "#C0C0C0", Blue: "#2563eb", Red: "#dc2626",
    Green: "#16a34a", Beige: "#f5f5dc", Grey: "#9ca3af", Burgundy: "#800020", Khaki: "#c3b091",
    Pink: "#ec4899", Cream: "#fffdd0"
  }

  const sizeStock = activeSize ? getStockForSize(currentProduct, activeSize) : 0

  return (
    <section id="viewer" className="py-20 md:py-28 bg-black">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-white tracking-tight text-balance md:text-5xl">
          Interactive 3D Preview
        </h2>

        {/* Nav dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {viewerProducts.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrentIdx(i); setActiveColor(0); setActiveSize(""); setRotation({ x: 0, y: 0 }) }}
              className={`h-2.5 w-2.5 rounded-full transition-all ${currentIdx === i ? "scale-125 bg-[#ff3366]" : "bg-neutral-700 hover:bg-neutral-500"}`}
              aria-label={`View product ${i + 1}`}
            />
          ))}
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Controls */}
          <div className="flex flex-col gap-5 lg:order-1">
            <h3 className="font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
              {currentProduct.name}
            </h3>
            <p className="leading-relaxed text-neutral-400">{currentProduct.description}</p>

            {/* Colors */}
            {currentProduct.colors?.length > 0 && (
              <div>
                <p className="mb-3 text-sm font-semibold text-neutral-300">Color</p>
                <div className="flex gap-3">
                  {currentProduct.colors.map((color: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setActiveColor(i)}
                      className={`relative h-10 w-10 rounded-full border-[3px] transition-all ${
                        activeColor === i ? "scale-110 border-white" : "border-transparent"
                      }`}
                      style={{ backgroundColor: colorCodes[color] || "#666" }}
                      aria-label={`Select ${color} color`}
                    >
                      {activeColor === i && <span className="absolute -inset-1 rounded-full border border-white/50" />}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-neutral-500">{currentProduct.colors[activeColor]}</p>
              </div>
            )}

            {/* Sizes with stock */}
            {currentProduct.sizes?.length > 0 && (
              <div>
                <p className="mb-3 text-sm font-semibold text-neutral-300">Size</p>
                <div className="flex flex-wrap gap-2.5">
                  {currentProduct.sizes.map((size: string) => {
                    const stock = getStockForSize(currentProduct, size)
                    return (
                      <button
                        key={size}
                        onClick={() => setActiveSize(size)}
                        disabled={stock === 0}
                        className={`relative rounded-lg border-2 px-5 py-2.5 text-sm font-semibold transition-all ${
                          activeSize === size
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
                {activeSize && (
                  <p className="mt-2 text-xs text-neutral-500 flex items-center gap-1.5">
                    <Package className="w-3 h-3" />
                    {sizeStock > 0 ? `${sizeStock} in stock for size ${activeSize}` : `Size ${activeSize} is out of stock`}
                  </p>
                )}
              </div>
            )}

            <p className="font-serif text-3xl font-bold text-[#ff3366]">
              ${Number(currentProduct.price).toFixed(2)}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => {
                  if (activeSize) addToCart(currentProduct, activeSize, currentProduct.colors?.[activeColor] || "Default")
                }}
                disabled={!activeSize || sizeStock === 0}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#ff3366] px-8 py-4 font-semibold text-white transition-all hover:bg-[#ff1a55] hover:shadow-lg hover:shadow-[#ff3366]/20 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-5 w-5" />
                {activeSize ? `Add ${activeSize} to Cart` : "Select a Size"}
              </button>
              {currentProduct.ar_enabled && (
                <button
                  onClick={() => { setArProduct(currentProduct); setArOpen(true) }}
                  className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl border-2 border-neutral-700 bg-transparent px-8 py-4 font-semibold text-white transition-all hover:border-neutral-500 hover:bg-neutral-900"
                >
                  <Box className="h-5 w-5" />
                  Try in AR
                </button>
              )}
            </div>
          </div>

          {/* 3D Viewer */}
          <div className="lg:order-2 relative">
            <button
              onClick={() => handleNav(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              aria-label="Previous product"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleNav(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              aria-label="Next product"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              className="relative h-[400px] overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800 md:h-[500px]"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{ touchAction: "none", cursor: isDragging ? "grabbing" : "grab" }}
            >
              <div className="flex h-full w-full select-none items-center justify-center">
                <div
                  className="transition-transform duration-100"
                  style={{ transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
                >
                  <Image
                    src={currentProduct.image_url || "/images/product-jacket.jpg"}
                    alt={currentProduct.name}
                    width={350}
                    height={350}
                    className="pointer-events-none object-contain drop-shadow-2xl"
                    draggable={false}
                  />
                </div>
              </div>

              <div className="absolute bottom-4 right-4 rounded-full bg-white/10 px-3 py-1.5 text-xs text-neutral-400 backdrop-blur-sm">
                Drag to rotate
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
