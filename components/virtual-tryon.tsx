"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { X, Upload, RotateCcw, Camera, Eye, ChevronLeft, ChevronRight, Sparkles, User, Shirt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store-context"
import Image from "next/image"

type ViewAngle = "front" | "side" | "back"

export function VirtualTryOn() {
  const { products } = useStore()
  const [isOpen, setIsOpen] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [processed, setProcessed] = useState(false)
  const [viewAngle, setViewAngle] = useState<ViewAngle>("front")
  const [rotation, setRotation] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const arProducts = products.filter(p => p.ar_enabled)
  const selected = arProducts.find(p => p.id === selectedProduct)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setUploadedImage(ev.target?.result as string)
      setProcessed(false)
    }
    reader.readAsDataURL(file)
  }

  const handleProcess = useCallback(() => {
    if (!uploadedImage || !selectedProduct) return
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      setProcessed(true)
    }, 3000)
  }, [uploadedImage, selectedProduct])

  // Draw composite on canvas
  useEffect(() => {
    if (!processed || !canvasRef.current || !uploadedImage || !selected) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const personImg = new window.Image()
    personImg.crossOrigin = "anonymous"
    personImg.onload = () => {
      canvas.width = 400
      canvas.height = 500
      ctx.clearRect(0, 0, 400, 500)

      // Draw person
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(0, 0, 400, 500, 16)
      ctx.clip()
      const scale = Math.max(400 / personImg.width, 500 / personImg.height)
      const w = personImg.width * scale
      const h = personImg.height * scale
      ctx.drawImage(personImg, (400 - w) / 2, (500 - h) / 2, w, h)
      ctx.restore()

      // Overlay product with blend
      if (selected.image_url) {
        const productImg = new window.Image()
        productImg.crossOrigin = "anonymous"
        productImg.onload = () => {
          ctx.globalAlpha = 0.55
          ctx.globalCompositeOperation = "multiply"
          const pw = 200
          const ph = (productImg.height / productImg.width) * pw
          const offsetX = viewAngle === "side" ? 130 : 100
          ctx.drawImage(productImg, offsetX, 80, pw, ph)
          ctx.globalAlpha = 1
          ctx.globalCompositeOperation = "source-over"

          // AR overlay effect
          ctx.strokeStyle = "#ff3366"
          ctx.lineWidth = 1
          ctx.setLineDash([4, 8])
          ctx.strokeRect(offsetX - 5, 75, pw + 10, ph + 10)
          ctx.setLineDash([])
        }
        productImg.src = selected.image_url
      }
    }
    personImg.src = uploadedImage
  }, [processed, uploadedImage, selected, viewAngle])

  useEffect(() => {
    if (!processed) return
    const interval = setInterval(() => {
      setRotation(r => (r + 0.5) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [processed])

  if (!isOpen) {
    return (
      <section id="tryon" className="py-20 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose/30 bg-rose-light mb-6">
            <Sparkles className="w-4 h-4 text-rose" />
            <span className="text-sm font-medium text-rose font-serif">AI-Powered</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-serif mb-4 text-balance">
            Virtual Try-On Experience
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your photo and see how any item looks on you. Powered by NanoBanana AI technology
            with 360-degree view simulation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
            {[
              { icon: Upload, title: "Upload Photo", desc: "Take or upload a full-body photo" },
              { icon: Shirt, title: "Choose Item", desc: "Select any AR-enabled product" },
              { icon: Eye, title: "View in 3D", desc: "Rotate and inspect from every angle" }
            ].map((step, i) => (
              <div key={i} className="p-6 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-rose/10 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-rose" />
                </div>
                <h3 className="font-semibold text-white font-serif">{step.title}</h3>
                <p className="text-sm text-neutral-500">{step.desc}</p>
              </div>
            ))}
          </div>
          <Button
            onClick={() => setIsOpen(true)}
            className="bg-rose hover:bg-rose-hover text-white px-10 py-6 text-lg font-semibold rounded-xl"
          >
            <Camera className="w-5 h-5 mr-2" />
            Start Virtual Try-On
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section id="tryon" className="py-20 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white font-serif">Virtual Try-On Studio</h2>
          <Button variant="ghost" onClick={() => { setIsOpen(false); setProcessed(false); setUploadedImage(null) }}
            className="text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Upload + Product Selection */}
          <div className="space-y-6">
            {/* Upload Area */}
            <div
              className="relative rounded-xl border-2 border-dashed border-neutral-700 bg-neutral-900/50 overflow-hidden cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
              style={{ minHeight: 300 }}
            >
              {uploadedImage ? (
                <div className="relative w-full" style={{ height: 300 }}>
                  <Image src={uploadedImage} alt="Uploaded photo" fill className="object-cover rounded-xl" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium">Click to change photo</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-4 py-16">
                  <div className="w-20 h-20 rounded-full bg-neutral-800 flex items-center justify-center">
                    <User className="w-10 h-10 text-neutral-500" />
                  </div>
                  <p className="text-neutral-400 font-medium">Upload a full-body photo</p>
                  <p className="text-sm text-neutral-600">JPG, PNG up to 10MB</p>
                </div>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
            </div>

            {/* Product Selection */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-3">Select Product</h3>
              <div className="grid grid-cols-2 gap-3">
                {arProducts.map(p => (
                  <button
                    key={p.id}
                    onClick={() => { setSelectedProduct(p.id); setProcessed(false) }}
                    className={`relative rounded-lg border overflow-hidden transition-all ${
                      selectedProduct === p.id
                        ? "border-rose ring-2 ring-rose/30"
                        : "border-neutral-800 hover:border-neutral-600"
                    }`}
                  >
                    <div className="relative h-24 bg-neutral-900">
                      {p.image_url && <Image src={p.image_url} alt={p.name} fill className="object-cover" />}
                    </div>
                    <div className="p-2 bg-neutral-900">
                      <p className="text-xs text-white font-medium truncate">{p.name}</p>
                      <p className="text-xs text-rose">${Number(p.price).toFixed(2)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleProcess}
              disabled={!uploadedImage || !selectedProduct || processing}
              className="w-full bg-rose hover:bg-rose-hover text-white py-6 text-lg font-semibold rounded-xl disabled:opacity-50"
            >
              {processing ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing with NanoBanana AI...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Generate Try-On Preview
                </span>
              )}
            </Button>
          </div>

          {/* Right: 3D Preview */}
          <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 overflow-hidden">
            {processing ? (
              <div className="flex flex-col items-center justify-center gap-6 py-20">
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 rounded-full border-4 border-neutral-700" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-rose animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-rose" />
                </div>
                <div className="text-center">
                  <p className="text-white font-semibold mb-1">NanoBanana AI Processing</p>
                  <p className="text-sm text-neutral-500">Analyzing body shape and fitting garment...</p>
                </div>
                <div className="w-48 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose rounded-full animate-pulse" style={{ width: "60%" }} />
                </div>
              </div>
            ) : processed && uploadedImage && selected ? (
              <div className="flex flex-col">
                {/* Canvas Preview */}
                <div className="relative flex items-center justify-center bg-neutral-950 p-6" style={{ minHeight: 400 }}>
                  <div style={{ transform: `perspective(800px) rotateY(${viewAngle === 'side' ? 35 : viewAngle === 'back' ? 180 : 0}deg)`, transition: 'transform 0.6s ease' }}>
                    <canvas ref={canvasRef} className="rounded-xl shadow-2xl shadow-rose/10 max-w-full" style={{ maxHeight: 400 }} />
                  </div>
                  {/* Rotation indicator */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-neutral-700">
                    <RotateCcw className="w-3.5 h-3.5 text-rose animate-spin" style={{ animationDuration: '3s' }} />
                    <span className="text-xs text-neutral-300">3D View</span>
                  </div>
                </div>

                {/* View Controls */}
                <div className="p-4 border-t border-neutral-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-neutral-400">View Angle</span>
                    <span className="text-xs text-neutral-600">{Math.round(rotation)}deg</span>
                  </div>
                  <div className="flex gap-2">
                    {(["front", "side", "back"] as ViewAngle[]).map(angle => (
                      <button
                        key={angle}
                        onClick={() => setViewAngle(angle)}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-medium capitalize transition-all ${
                          viewAngle === angle
                            ? "bg-rose text-white"
                            : "bg-neutral-800 text-neutral-400 hover:text-white"
                        }`}
                      >
                        {angle}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button
                      variant="outline"
                      onClick={() => setViewAngle(v => v === "front" ? "side" : v === "side" ? "back" : "front")}
                      className="flex-1 border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 bg-transparent"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" /> Rotate Left
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setViewAngle(v => v === "back" ? "side" : v === "side" ? "front" : "back")}
                      className="flex-1 border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 bg-transparent"
                    >
                      Rotate Right <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 py-20">
                <div className="w-20 h-20 rounded-full bg-neutral-800/50 flex items-center justify-center">
                  <Eye className="w-10 h-10 text-neutral-600" />
                </div>
                <p className="text-neutral-500 text-center px-6">
                  Upload a photo and select a product to see your 3D try-on preview
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
