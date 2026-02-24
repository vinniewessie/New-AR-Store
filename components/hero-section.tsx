"use client"

import Image from "next/image"
import { useStore } from "@/lib/store-context"
import { Shirt, Box, Sparkles, Eye } from "lucide-react"

export function HeroSection() {
  const { setTryOnOpen, setTourOpen } = useStore()

  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-[100vh] overflow-hidden bg-black text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-fashion.jpg"
          alt="Fashion AR experience"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100vh] max-w-7xl flex-col justify-center px-6 pb-20 pt-40">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#ff3366]/10 border border-[#ff3366]/20 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-[#ff3366]" />
            <span className="text-xs font-medium text-[#ff3366] uppercase tracking-wider">New AR Experience</span>
          </div>

          <h1 className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-balance md:text-7xl">
            Fashion Reimagined in{" "}
            <span className="text-[#ff3366]">Augmented Reality</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400 md:text-xl">
            Experience the future of shopping with our immersive AR try-on technology. Visualize, customize, and wear before you buy.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("#products")}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#ff3366] px-8 py-4 font-semibold text-white transition-all hover:bg-[#ff1a55] hover:shadow-lg hover:shadow-[#ff3366]/20"
            >
              <Shirt className="h-5 w-5" />
              Explore Collection
            </button>
            <button
              onClick={() => setTryOnOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-xl border border-neutral-700 bg-neutral-900/50 px-8 py-4 font-semibold text-white transition-all hover:border-neutral-500 hover:bg-neutral-800"
            >
              <Box className="h-5 w-5" />
              Virtual Try-On
            </button>
            <button
              onClick={() => setTourOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-xl border border-neutral-700 bg-neutral-900/50 px-6 py-4 font-semibold text-white transition-all hover:border-neutral-500 hover:bg-neutral-800"
            >
              <Eye className="h-5 w-5" />
              360 Store Tour
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-600">Scroll to explore</span>
          <div className="h-10 w-6 rounded-full border-2 border-neutral-700">
            <div className="mx-auto mt-2 h-2 w-1 animate-bounce rounded-full bg-[#ff3366]" />
          </div>
        </div>
      </div>
    </section>
  )
}
