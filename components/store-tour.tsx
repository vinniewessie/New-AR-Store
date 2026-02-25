"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { MapPin, ShoppingBag, ChevronRight, X, Navigation, Maximize2, Minimize2, RotateCcw, Eye, ZoomIn, ZoomOut, Volume2, VolumeX, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store-context"
import Image from "next/image"

interface StoreZone {
  id: string
  name: string
  image: string
  icon: string
  description: string
  category: string
  ambience: string
  hotspots: { x: number; y: number; label: string; productIndex: number }[]
  connections: string[]
}

const STORE_ZONES: StoreZone[] = [
  {
    id: "entrance",
    name: "Grand Entrance",
    image: "/images/store-entrance.jpg",
    icon: "door",
    description: "Welcome to EDGARS AR Store. Explore our curated luxury collections across four immersive zones.",
    category: "all",
    ambience: "Ambient jazz plays softly overhead",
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
    icon: "shirt",
    description: "Premium menswear featuring leather jackets, cashmere sweaters, and urban streetwear.",
    category: "men",
    ambience: "Deep bass beats set the tone",
    hotspots: [
      { x: 25, y: 50, label: "Leather Jackets", productIndex: 0 },
      { x: 55, y: 35, label: "Street Hoodies", productIndex: 2 },
      { x: 80, y: 55, label: "Cashmere Knits", productIndex: 6 },
    ],
    connections: ["entrance", "womens"],
  },
  {
    id: "womens",
    name: "Women's Collection",
    image: "/images/store-womens.jpg",
    icon: "sparkles",
    description: "Elegant dresses, tailored blazers, and statement footwear for the modern woman.",
    category: "women",
    ambience: "Soft piano melodies fill the air",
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
    icon: "gem",
    description: "Designer sunglasses, handcrafted Italian leather handbags, and premium accessories.",
    category: "accessories",
    ambience: "Sophisticated lounge music plays",
    hotspots: [
      { x: 35, y: 45, label: "Aviator Sunglasses", productIndex: 4 },
      { x: 65, y: 50, label: "Leather Handbags", productIndex: 7 },
    ],
    connections: ["entrance", "womens"],
  },
]

const ZONE_ICONS: Record<string, string> = {
  entrance: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  mens: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  womens: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
  accessories: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
}

export function StoreTour() {
  const { products, addToCart } = useStore()
  const [activeZone, setActiveZone] = useState<string>("entrance")
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [ambientSound, setAmbientSound] = useState(false)
  const [visitedZones, setVisitedZones] = useState<Set<string>>(new Set(["entrance"]))
  const [showMinimap, setShowMinimap] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const zone = STORE_ZONES.find(z => z.id === activeZone)!
  const connectedZones = STORE_ZONES.filter(z => zone.connections.includes(z.id))

  const navigateTo = useCallback((zoneId: string) => {
    if (zoneId === activeZone) return
    setTransitioning(true)
    setActiveHotspot(null)
    setPanOffset({ x: 0, y: 0 })
    setZoom(1)
    setTimeout(() => {
      setActiveZone(zoneId)
      setVisitedZones(prev => new Set([...prev, zoneId]))
      setTransitioning(false)
    }, 700)
  }, [activeZone])

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y })
  }
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragStart) return
    const maxPan = (zoom - 1) * 200
    setPanOffset({
      x: Math.max(-maxPan, Math.min(maxPan, e.clientX - dragStart.x)),
      y: Math.max(-maxPan, Math.min(maxPan, e.clientY - dragStart.y)),
    })
  }
  const handleMouseUp = () => setDragStart(null)

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    setZoom(z => Math.min(2.5, Math.max(0.8, z - e.deltaY * 0.001)))
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener("wheel", handleWheel, { passive: false })
    return () => el.removeEventListener("wheel", handleWheel)
  }, [handleWheel])

  useEffect(() => {
    setPanOffset({ x: 0, y: 0 })
    setZoom(1)
  }, [activeZone])

  const product = activeHotspot !== null ? products[zone.hotspots[activeHotspot]?.productIndex] : null
  const progress = Math.round((visitedZones.size / STORE_ZONES.length) * 100)

  return (
    <section id="tour" className="py-20 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose/30 bg-rose-light mb-6">
            <Navigation className="w-4 h-4 text-rose" />
            <span className="text-sm font-medium text-rose font-serif">360 Experience</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-serif mb-4 text-balance">
            Virtual Store Tour
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Walk through our store from anywhere. Click hotspots to discover products, navigate between zones, and shop as if you were here.
          </p>
          {/* Visit Progress */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-1.5">
              {STORE_ZONES.map(z => (
                <div key={z.id} className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${visitedZones.has(z.id) ? "bg-rose scale-110" : "bg-neutral-700"}`} />
              ))}
            </div>
            <span className="text-xs text-neutral-500">{progress}% explored</span>
          </div>
        </div>

        {/* Main Viewer */}
        <div className={`relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl shadow-black/50 ${isExpanded ? "fixed inset-4 z-50 rounded-3xl" : ""}`}>
          {/* Panoramic View */}
          <div
            ref={containerRef}
            className={`relative overflow-hidden cursor-grab active:cursor-grabbing ${isExpanded ? "h-full" : "h-[550px]"}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Image Layer */}
            <div
              className="absolute inset-0"
              style={{
                opacity: transitioning ? 0 : 1,
                transform: `scale(${zoom}) translate(${panOffset.x / zoom}px, ${panOffset.y / zoom}px)`,
                transition: dragStart ? "opacity 0.7s ease" : "transform 0.3s ease-out, opacity 0.7s ease",
              }}
            >
              <Image src={zone.image} alt={zone.name} fill className="object-cover" priority sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

              {/* Hotspots */}
              {!transitioning && zone.hotspots.map((hotspot, i) => (
                <button
                  key={i}
                  className="absolute z-10 group"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: "translate(-50%, -50%)" }}
                  onClick={(e) => { e.stopPropagation(); setActiveHotspot(activeHotspot === i ? null : i) }}
                >
                  <div className={`relative transition-all duration-300 ${activeHotspot === i ? "scale-125" : "hover:scale-110"}`}>
                    {/* Outer pulse */}
                    <div className="absolute -inset-3 rounded-full bg-rose/20 animate-ping" style={{ animationDuration: "2.5s" }} />
                    <div className="absolute -inset-1.5 rounded-full bg-rose/10 animate-pulse" />
                    {/* Core button */}
                    <div className={`relative flex items-center justify-center w-11 h-11 rounded-full border-2 backdrop-blur-md transition-all ${
                      activeHotspot === i
                        ? "bg-rose border-rose shadow-xl shadow-rose/50"
                        : "bg-black/50 border-white/40 hover:border-rose hover:bg-rose/20"
                    }`}>
                      <ShoppingBag className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  {/* Floating label */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap pointer-events-none">
                    <div className="px-3 py-1.5 rounded-lg bg-black/90 backdrop-blur-sm border border-neutral-700/50 text-xs text-white font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0 shadow-xl">
                      {hotspot.label}
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/90 border-l border-t border-neutral-700/50 rotate-45" />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Top Left: Zone Badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-3">
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl">
                <MapPin className="w-4 h-4 text-rose" />
                <div>
                  <span className="text-sm font-semibold text-white font-serif block leading-tight">{zone.name}</span>
                  <span className="text-[10px] text-neutral-400">{zone.ambience}</span>
                </div>
              </div>
            </div>

            {/* Top Right: Controls */}
            <div className="absolute top-4 right-4 z-20 flex gap-2">
              <button onClick={() => setZoom(z => Math.min(2.5, z + 0.3))} className="w-9 h-9 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-black/80 transition-all" aria-label="Zoom in">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(z => Math.max(0.8, z - 0.3))} className="w-9 h-9 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-black/80 transition-all" aria-label="Zoom out">
                <ZoomOut className="w-4 h-4" />
              </button>
              <button onClick={() => { setPanOffset({ x: 0, y: 0 }); setZoom(1) }} className="w-9 h-9 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-black/80 transition-all" aria-label="Reset view">
                <RotateCcw className="w-4 h-4" />
              </button>
              <button onClick={() => setAmbientSound(!ambientSound)} className="w-9 h-9 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-black/80 transition-all" aria-label="Toggle sound">
                {ambientSound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button onClick={() => setShowMinimap(!showMinimap)} className="w-9 h-9 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-black/80 transition-all" aria-label="Toggle minimap">
                <Compass className="w-4 h-4" />
              </button>
              <button onClick={() => setIsExpanded(!isExpanded)} className="w-9 h-9 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-black/80 transition-all" aria-label="Toggle fullscreen">
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              {isExpanded && (
                <button onClick={() => setIsExpanded(false)} className="w-9 h-9 rounded-lg bg-rose/80 backdrop-blur-xl border border-rose flex items-center justify-center text-white hover:bg-rose transition-all" aria-label="Close fullscreen">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Minimap (bottom-left) */}
            {showMinimap && (
              <div className="absolute bottom-20 left-4 z-20 w-48 bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-2xl">
                <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 font-medium">Store Map</div>
                <div className="relative w-full aspect-[4/3]">
                  {/* Simple grid layout */}
                  {STORE_ZONES.map((z, i) => {
                    const positions = [
                      { x: 25, y: 20 }, { x: 75, y: 20 }, { x: 25, y: 75 }, { x: 75, y: 75 },
                    ]
                    const pos = positions[i]
                    return (
                      <button
                        key={z.id}
                        onClick={() => navigateTo(z.id)}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group/map"
                        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      >
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[8px] font-bold transition-all ${
                          z.id === activeZone
                            ? "bg-rose text-white scale-110 shadow-lg shadow-rose/40"
                            : visitedZones.has(z.id)
                            ? "bg-neutral-700 text-white hover:bg-neutral-600"
                            : "bg-neutral-800 text-neutral-500 hover:bg-neutral-700"
                        }`}>
                          {z.name.charAt(0)}
                        </div>
                        <span className="absolute top-full left-1/2 -translate-x-1/2 text-[8px] text-neutral-500 whitespace-nowrap mt-0.5 opacity-0 group-hover/map:opacity-100 transition-opacity">{z.name}</span>
                      </button>
                    )
                  })}
                  {/* Connection lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                    <line x1="25" y1="20" x2="75" y2="20" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="25" y1="20" x2="25" y2="75" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="25" y1="20" x2="75" y2="75" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="25" y1="75" x2="75" y2="75" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3,3" />
                  </svg>
                </div>
              </div>
            )}

            {/* Product Quick View Card */}
            {product && activeHotspot !== null && (
              <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-center">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/10 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-800 ring-2 ring-white/10">
                    {product.image_url && <Image src={product.image_url} alt={product.name} fill className="object-cover" sizes="80px" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{product.name}</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">{product.category}</p>
                    <p className="text-lg font-bold text-rose mt-1">${Number(product.price).toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      size="sm"
                      onClick={() => addToCart(product, product.sizes?.[0] || "M", product.colors?.[0] || "Black")}
                      className="bg-rose hover:bg-rose-hover text-white text-xs px-4"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 mr-1.5" /> Add
                    </Button>
                    <button onClick={() => setActiveHotspot(null)} className="text-[10px] text-neutral-500 hover:text-white transition-colors">
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Transition overlay */}
            {transitioning && (
              <div className="absolute inset-0 z-30 bg-black flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-rose border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm text-neutral-400">Navigating...</p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Bar */}
          <div className="p-4 border-t border-neutral-800 bg-neutral-950/95 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5 text-rose" />
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Navigate</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-neutral-600">Drag to pan / Scroll to zoom</span>
                <span className="text-[10px] text-neutral-700">|</span>
                <span className="text-[10px] text-neutral-600">Zoom: {Math.round(zoom * 100)}%</span>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {STORE_ZONES.map(z => (
                <button
                  key={z.id}
                  onClick={() => navigateTo(z.id)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border whitespace-nowrap transition-all flex-shrink-0 group/nav ${
                    z.id === activeZone
                      ? "bg-rose/10 border-rose/40 text-rose shadow-lg shadow-rose/5"
                      : visitedZones.has(z.id)
                      ? "bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white hover:bg-neutral-800"
                      : "bg-neutral-900/50 border-neutral-800 text-neutral-500 hover:border-neutral-600 hover:text-neutral-300"
                  }`}
                >
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={ZONE_ICONS[z.id] || ZONE_ICONS.entrance} />
                  </svg>
                  <span className="text-sm font-medium">{z.name}</span>
                  {z.id !== activeZone && connectedZones.find(cz => cz.id === z.id) && (
                    <ChevronRight className="w-3.5 h-3.5 text-neutral-600 group-hover/nav:text-neutral-400 transition-colors" />
                  )}
                  {!visitedZones.has(z.id) && z.id !== activeZone && (
                    <span className="w-1.5 h-1.5 rounded-full bg-rose animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Zone Info */}
        <div className="mt-6 text-center">
          <p className="text-neutral-500 text-sm max-w-lg mx-auto">{zone.description}</p>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-1.5 text-xs text-neutral-600">
              <Eye className="w-3.5 h-3.5" /> {zone.hotspots.length} products in view
            </div>
            <div className="flex items-center gap-1.5 text-xs text-neutral-600">
              <Navigation className="w-3.5 h-3.5" /> {connectedZones.length} connected zones
            </div>
            <div className="flex items-center gap-1.5 text-xs text-neutral-600">
              <Compass className="w-3.5 h-3.5" /> {visitedZones.size}/{STORE_ZONES.length} visited
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
