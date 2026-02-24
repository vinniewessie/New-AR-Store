"use client"

import { Maximize2, UserCheck, Palette, Smartphone } from "lucide-react"

const features = [
  {
    icon: Maximize2,
    title: "True-to-Scale 3D Models",
    description: "Realistic 3D visualization with accurate sizing and fit for every item in our collection.",
  },
  {
    icon: UserCheck,
    title: "Virtual Try-On",
    description: "Use your phone's camera to virtually try on clothes and see how they look on you.",
  },
  {
    icon: Palette,
    title: "Instant Color Change",
    description: "Tap to change colors and see products update instantly in 3D and AR views.",
  },
  {
    icon: Smartphone,
    title: "Local Payments",
    description: "Seamless checkout with EcoCash, ZimSwitch, VISA and all major payment options.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-serif text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
          Revolutionary Shopping Experience
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-rose-light text-rose transition-transform group-hover:scale-110">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-6 font-serif text-lg font-bold text-card-foreground">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
