"use client"

import Image from "next/image"
import { Shirt, Box } from "lucide-react"

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-[100vh] overflow-hidden bg-primary text-primary-foreground">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-fashion.jpg"
          alt="Fashion AR experience"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100vh] max-w-7xl flex-col justify-center px-6 pb-20 pt-40">
        <div className="max-w-2xl">
          <h1 className="font-serif text-5xl font-extrabold leading-[1.1] tracking-tight text-balance md:text-7xl">
            Fashion Reimagined in Augmented Reality
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/75 md:text-xl">
            Experience the future of shopping with our immersive AR try-on technology. Visualize, customize, and wear before you buy.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("#products")}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-rose px-8 py-4 font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-rose-hover hover:shadow-lg hover:shadow-rose/30"
            >
              <Shirt className="h-5 w-5" />
              Explore Collection
            </button>
            <button
              onClick={() => scrollTo("#viewer")}
              className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-primary-foreground/30 bg-transparent px-8 py-4 font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:border-primary-foreground hover:bg-primary-foreground/10"
            >
              <Box className="h-5 w-5" />
              Try AR Demo
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50">Scroll to explore</span>
          <div className="h-10 w-6 rounded-full border-2 border-primary-foreground/30">
            <div className="mx-auto mt-2 h-2 w-1 animate-bounce rounded-full bg-primary-foreground/60" />
          </div>
        </div>
      </div>
    </section>
  )
}
