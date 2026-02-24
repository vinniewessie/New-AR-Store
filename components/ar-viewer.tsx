"use client"

import { useStore } from "@/lib/store-context"
import Image from "next/image"
import { X, Camera, RotateCcw, Maximize2, Scan } from "lucide-react"
import { useState, useEffect } from "react"

export function ARViewer() {
  const { arOpen, setArOpen, arProduct } = useStore()
  const [scanning, setScanning] = useState(true)

  useEffect(() => {
    if (arOpen) {
      setScanning(true)
      const timer = setTimeout(() => setScanning(false), 2500)
      return () => clearTimeout(timer)
    }
  }, [arOpen])

  if (!arOpen || !arProduct) return null

  return (
    <div className="fixed inset-0 z-[10000] flex flex-col bg-foreground">
      {/* Header */}
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between p-5">
        <button
          onClick={() => setArOpen(false)}
          className="flex items-center gap-2 rounded-full bg-foreground/60 px-5 py-2.5 text-sm font-medium text-primary-foreground backdrop-blur-md transition-colors hover:bg-foreground/80"
        >
          <X className="h-4 w-4" />
          Exit AR
        </button>
        <div className="rounded-full bg-foreground/60 px-4 py-2 text-xs font-medium text-primary-foreground backdrop-blur-md">
          {arProduct.name}
        </div>
      </div>

      {/* AR Canvas Area */}
      <div className="flex flex-1 flex-col items-center justify-center gap-8 p-8">
        {scanning ? (
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <Scan className="h-32 w-32 animate-pulse text-rose" />
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-rose" style={{ animationDuration: "3s" }} />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-primary-foreground">Initializing AR Session...</p>
              <p className="mt-2 text-sm text-primary-foreground/60">
                Point your camera at a flat surface
              </p>
            </div>
            <div className="h-1 w-48 overflow-hidden rounded-full bg-primary-foreground/20">
              <div className="h-full animate-pulse rounded-full bg-rose" style={{ width: "60%" }} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-8">
            {/* Simulated AR View */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-full border-2 border-dashed border-rose/30 animate-spin" style={{ animationDuration: "8s" }} />
              <div className="relative h-64 w-64 overflow-hidden rounded-2xl border-2 border-primary-foreground/20 md:h-80 md:w-80">
                <Image
                  src={arProduct.image}
                  alt={arProduct.name}
                  fill
                  className="object-cover"
                />
                {/* AR overlay grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,51,102,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,51,102,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-full bg-rose/20 p-4 backdrop-blur-sm">
                    <Camera className="h-8 w-8 text-primary-foreground" />
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-base font-semibold text-primary-foreground">AR Preview Active</p>
              <p className="mt-1 text-sm text-primary-foreground/60">
                Move your device to place {arProduct.name} in your space
              </p>
            </div>

            {/* AR Controls */}
            <div className="flex items-center gap-4">
              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/20">
                <RotateCcw className="h-6 w-6" />
              </button>
              <button className="flex h-16 w-16 items-center justify-center rounded-full bg-rose text-accent-foreground shadow-lg shadow-rose/40 transition-transform hover:scale-105">
                <Camera className="h-7 w-7" />
              </button>
              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/20">
                <Maximize2 className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom info */}
      <div className="px-6 pb-8 text-center">
        <p className="text-xs text-primary-foreground/40">
          AR experience requires camera access. For full body tracking, use a supported mobile device.
        </p>
      </div>
    </div>
  )
}
