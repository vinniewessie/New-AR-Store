"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import Image from "next/image"
import { useStore } from "@/lib/store-context"
import { products } from "@/lib/products"
import { ShoppingBag, Box } from "lucide-react"

export function ProductViewer() {
  const { addToCart, setArOpen, setArProduct, showNotification } = useStore()
  const [currentProduct, setCurrentProduct] = useState(products[0])
  const [activeColor, setActiveColor] = useState(0)
  const [activeSize, setActiveSize] = useState(0)
  const [activeDot, setActiveDot] = useState(0)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const lastPos = useRef({ x: 0, y: 0 })
  const viewerRef = useRef<HTMLDivElement>(null)

  const viewerProducts = products.filter((p) => p.arEnabled).slice(0, 4)

  const handleDotClick = (index: number) => {
    setActiveDot(index)
    const product = viewerProducts[index]
    if (product) {
      setCurrentProduct(product)
      setActiveColor(0)
      setActiveSize(0)
      setRotation({ x: 0, y: 0 })
    }
  }

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true)
    lastPos.current = { x: e.clientX, y: e.clientY }
  }, [])

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - lastPos.current.x
      const dy = e.clientY - lastPos.current.y
      setRotation((prev) => ({ x: prev.x + dy * 0.5, y: prev.y + dx * 0.5 }))
      lastPos.current = { x: e.clientX, y: e.clientY }
    },
    [isDragging]
  )

  const handlePointerUp = useCallback(() => setIsDragging(false), [])

  useEffect(() => {
    const handleUp = () => setIsDragging(false)
    window.addEventListener("pointerup", handleUp)
    return () => window.removeEventListener("pointerup", handleUp)
  }, [])

  const handleTryAR = () => {
    setArProduct(currentProduct)
    setArOpen(true)
  }

  return (
    <section id="viewer" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-serif text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
          Interactive 3D Preview
        </h2>

        {/* Dot indicator */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {viewerProducts.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                activeDot === i ? "scale-125 bg-rose" : "bg-foreground/10 hover:bg-foreground/20"
              }`}
              aria-label={`View product ${i + 1}`}
            />
          ))}
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Controls */}
          <div className="flex flex-col gap-6 lg:order-1">
            <h3 className="font-serif text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              {currentProduct.name}
            </h3>
            <p className="leading-relaxed text-muted-foreground">{currentProduct.description}</p>

            {/* Colors */}
            <div>
              <p className="mb-3 text-sm font-semibold text-foreground">Color</p>
              <div className="flex gap-3">
                {currentProduct.colorCodes.map((code, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveColor(i)}
                    className={`relative h-10 w-10 rounded-full border-[3px] transition-all ${
                      activeColor === i ? "scale-110 border-foreground" : "border-transparent"
                    }`}
                    style={{ backgroundColor: code }}
                    aria-label={`Select ${currentProduct.colors[i]} color`}
                  >
                    {activeColor === i && (
                      <span className="absolute -inset-1 rounded-full border border-foreground" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p className="mb-3 text-sm font-semibold text-foreground">Size</p>
              <div className="flex gap-2.5">
                {currentProduct.sizes.map((size, i) => (
                  <button
                    key={size}
                    onClick={() => setActiveSize(i)}
                    className={`rounded-lg border-2 px-5 py-2.5 text-sm font-semibold transition-all ${
                      activeSize === i
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground hover:border-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <p className="font-serif text-3xl font-extrabold text-foreground">
              ${currentProduct.price.toFixed(2)}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => addToCart(currentProduct)}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-rose px-8 py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30"
              >
                <ShoppingBag className="h-5 w-5" />
                Add to Cart
              </button>
              <button
                onClick={handleTryAR}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-2xl border-2 border-border bg-transparent px-8 py-4 font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground hover:bg-secondary"
              >
                <Box className="h-5 w-5" />
                Try in AR
              </button>
            </div>
          </div>

          {/* 3D Viewer Display */}
          <div className="lg:order-2">
            <div
              ref={viewerRef}
              className="relative h-[400px] overflow-hidden rounded-2xl bg-secondary md:h-[500px]"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{ touchAction: "none", cursor: isDragging ? "grabbing" : "grab" }}
            >
              <div className="flex h-full w-full select-none items-center justify-center">
                <div
                  className="transition-transform duration-100"
                  style={{
                    transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                  }}
                >
                  <Image
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    width={350}
                    height={350}
                    className="pointer-events-none object-contain drop-shadow-2xl"
                    draggable={false}
                  />
                </div>
              </div>

              {/* Color overlay hint */}
              <div
                className="absolute bottom-4 left-4 rounded-full px-3 py-1.5 text-xs font-medium text-primary-foreground"
                style={{ backgroundColor: currentProduct.colorCodes[activeColor] + "cc" }}
              >
                {currentProduct.colors[activeColor]}
              </div>

              <div className="absolute bottom-4 right-4 rounded-full bg-foreground/10 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-sm">
                Drag to rotate
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
