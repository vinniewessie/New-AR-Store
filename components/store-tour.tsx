"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { MapPin, Eye, ShoppingBag, ChevronRight, X, Navigation, Maximize2, Minimize2, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store-context"
import Image from "next/image"

interface StoreZone {
  id: string
  name: string
  image: string
  description: string
  category: string
  hotspots: { x: number; y: number; label: string; productIndex: number }[]
  connections: string[]
}

const STORE_ZONES: StoreZone[] = [
  {
    id: "entrance",
    name: "Grand Entrance",
    image: "/images/store-entrance.jpg",
    description: "Welcome to EDGARS AR Store. Explore our curated collections.",
    category: "all",
    hotspots: [
      { x: 30, y: 45, label: "Featured Display", productIndex: 0 },
      { x: 70, y: 40, label: "New Arrivals", productIndex: 1 },
    ],
    connections: ["mens", "womens", "accessories"],
  },
  {
    id: "mens",
    name: "Men's Collection",
    image: "/images/store-mens.jpg",
    description: "Premium menswear featuring leather jackets, sweaters, and streetwear.",
    category: "men",
    hotspots: [
      { x: 25, y: 50, label: "Leather Jackets", productIndex: 0 },
      { x: 55, y: 35, label: "Hoodies", productIndex: 2 },
      { x: 80, y: 55, label: "Sweaters", productIndex: 6 },
    ],
    connections: ["entrance", "womens"],
  },
  {
    id: "womens",
    name: "Women's Collection",
    image: "/images/store-womens.jpg",
    description: "Elegant dresses, tailored blazers, and luxury footwear.",
    category: "women",
    hotspots: [
      { x: 20, y: 40, label: "Evening Dresses", productIndex: 1 },
      { x: 50, y: 50, label: "Power Blazers", productIndex: 3 },
      { x: 75, y: 45, label: "Chelsea Boots", productIndex: 5 },
    ],
    connections: ["entrance", "accessories"],
  },
  {
    id: "accessories",
    name: "Accessories Vault",
    image: "/images/store-accessories.jpg",
    description: "Designer sunglasses, handcrafted handbags, and premium accessories.",
    category: "accessories",
    hotspots: [
      { x: 35, y: 45, label: "Aviator Sunglasses", productIndex: 4 },
      { x: 65, y: 50, label: "Leather Handbags", productIndex: 7 },
    ],
    connections: ["entrance", "womens"],
  },
]

export function StoreTour() {
  const { products, addToCart } = useStore()
  const [activeZone, setActiveZone] = useState<string>("entrance")
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  const zone = STORE_ZONES.find(z => z.id === activeZone)!
  const connectedZones = STORE_ZONES.filter(z => zone.connections.includes(z.id))

  const navigateTo = useCallback((zoneId: string) => {
    setTransitioning(true)
    setActiveHotspot(null)
    setPanOffset({ x: 0, y: 0 })
    setZoom(1)
    setTimeout(() => {
      setActiveZone(zoneId)
      setTransitioning(false)
    }, 600)
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y })
  }
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragStart) return
    setPanOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y })
  }
  const handleMouseUp = () => setDragStart(null)

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    setZoom(z => Math.min(2, Math.max(0.8, z - e.deltaY * 0.001)))
  }

  // Reset pan when zone changes
  useEffect(() => {
    setPanOffset({ x: 0, y: 0 })
    setZoom(1)
  }, [activeZone])

  const product = activeHotspot !== null ? products[zone.hotspots[activeHotspot]?.productIndex] : null

  return (
    <section id="tour" className="py-20 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose/30 bg-rose-light mb-6">
            <Navigation className="w-4 h-4 text-rose" />
            <span className="text-sm font-medium text-rose font-serif">Kuula-Inspired</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-serif mb-4 text-balance">
            360° Virtual Store Tour
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Explore our store from anywhere. Click hotspots to view products, navigate between sections, and shop as if you were here.
          </p>
        </div>

        {/* Main Viewer */}
        <div className={`relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 ${isExpanded ? "fixed inset-4 z-50" : ""}`}>
          {/* Panoramic View */}
          <div
            ref={containerRef}
            className="relative overflow-hidden cursor-grab active:cursor-grabbing h-[500px]"
            style={isExpanded ? { height: "100%" } : undefined}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
          >
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: transitioning ? 0 : 1,
                transform: `scale(${zoom}) translate(${panOffset.x / zoom}px, ${panOffset.y / zoom}px)`,
                transition: dragStart ? "opacity 0.5s" : "transform 0.3s ease, opacity 0.5s",
              }}
            >
              <Image
                src={zone.image}
                alt={zone.name}
                fill
                className="object-cover"
                priority
              />
              {/* Dark overlay for better hotspot visibility */}
              <div className="absolute inset-0 bg-black/20" />

              {/* Hotspots */}
              {zone.hotspots.map((hotspot, i) => (
                <button
                  key={i}
                  className={`absolute z-10 group transition-all duration-300 ${activeHotspot === i ? "scale-125" : "hover:scale-110"}`}
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: "translate(-50%, -50%)" }}
                  onClick={(e) => { e.stopPropagation(); setActiveHotspot(activeHotspot === i ? null : i) }}
                >
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-full border-2 backdrop-blur-sm transition-all ${
                    activeHotspot === i
                      ? "bg-rose border-rose shadow-lg shadow-rose/40"
                      : "bg-black/60 border-white/50 hover:border-rose hover:bg-rose/30"
                  }`}>
                    <ShoppingBag className="w-4 h-4 text-white" />
                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-rose/50 animate-ping" style={{ animationDuration: "2s" }} />
                  </div>
                  {/* Label */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap px-3 py-1 rounded-full bg-black/80 border border-neutral-700 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {hotspot.label}
                  </div>
                </button>
              ))}
            </div>

            {/* Zone Name Overlay */}
            <div className="absolute top-4 left-4 z-20">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/70 backdrop-blur-md border border-neutral-700">
                <MapPin className="w-4 h-4 text-rose" />
                <span className="text-sm font-semibold text-white font-serif">{zone.name}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="absolute top-4 right-4 z-20 flex gap-2">
              <button
                onClick={() => { setPanOffset({ x: 0, y: 0 }); setZoom(1) }}
                className="w-9 h-9 rounded-lg bg-black/70 backdrop-blur-md border border-neutral-700 flex items-center justify-center text-white hover:border-neutral-500 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-9 h-9 rounded-lg bg-black/70 backdrop-blur-md border border-neutral-700 flex items-center justify-center text-white hover:border-neutral-500 transition-colors"
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              {isExpanded && (
                <button
                  onClick={() => setIsExpanded(false)}
                  className="w-9 h-9 rounded-lg bg-black/70 backdrop-blur-md border border-neutral-700 flex items-center justify-center text-white hover:border-neutral-500"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Product Quick View */}
            {product && activeHotspot !== null && (
              <div className="absolute bottom-4 left-4 right-4 z-20 animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-neutral-700 max-w-lg">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-800">
                    {product.image_url && <Image src={product.image_url} alt={product.name} fill className="object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{product.name}</h4>
                    <p className="text-rose font-bold">${Number(product.price).toFixed(2)}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => addToCart(product, product.sizes?.[0] || "M", product.colors?.[0] || "Black")}
                    className="bg-rose hover:bg-rose-hover text-white flex-shrink-0"
                  >
                    <ShoppingBag className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Floor Plan Navigation */}
          <div className="p-4 border-t border-neutral-800 bg-neutral-950/90">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Navigate To</span>
              <span className="text-xs text-neutral-600">Drag to pan, scroll to zoom</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {STORE_ZONES.map(z => (
                <button
                  key={z.id}
                  onClick={() => navigateTo(z.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border whitespace-nowrap transition-all flex-shrink-0 ${
                    z.id === activeZone
                      ? "bg-rose/10 border-rose text-rose"
                      : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-sm font-medium">{z.name}</span>
                  {z.id !== activeZone && connectedZones.find(cz => cz.id === z.id) && (
                    <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section Description */}
        <div className="mt-6 text-center">
          <p className="text-neutral-500 text-sm">{zone.description}</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-1.5 text-xs text-neutral-600">
              <Eye className="w-3.5 h-3.5" /> {zone.hotspots.length} products in view
            </div>
            <div className="flex items-center gap-1.5 text-xs text-neutral-600">
              <Navigation className="w-3.5 h-3.5" /> {connectedZones.length} connected sections
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
