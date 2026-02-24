"use client"

import { Maximize2, UserCheck, Palette, Smartphone } from "lucide-react"

const features = [
  {
    icon: Maximize2,
    title: "True-to-Scale 3D Models",
    description: "Realistic 3D visualization with accurate sizing and fit for every item in our collection.",
    color: "#ff3366",
  },
  {
    icon: UserCheck,
    title: "Virtual Try-On",
    description: "Use your phone's camera to virtually try on clothes and see how they look on you.",
    color: "#00A859",
  },
  {
    icon: Palette,
    title: "Instant Color Change",
    description: "Tap to change colors and see products update instantly in 3D and AR views.",
    color: "#3b82f6",
  },
  {
    icon: Smartphone,
    title: "Local Payments",
    description: "Seamless checkout with EcoCash, ZimSwitch, VISA and all major payment options.",
    color: "#f59e0b",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-serif text-3xl font-bold tracking-tight text-white text-balance md:text-5xl">
          Revolutionary Shopping Experience
        </h2>
        <p className="mt-4 text-center text-neutral-400 max-w-lg mx-auto">
          Cutting-edge technology meets premium fashion
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl bg-neutral-900 border border-neutral-800 p-8 text-center transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-black/30"
            >
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}15` }}
              >
                <feature.icon className="h-7 w-7" style={{ color: feature.color }} />
              </div>
              <h3 className="mt-5 font-serif text-base font-bold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
