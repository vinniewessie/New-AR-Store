"use client"

import { useEffect, useState } from "react"

export function SplashScreen() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setProgress(100), 100)
    const hideTimer = setTimeout(() => setVisible(false), 2800)
    return () => {
      clearTimeout(timer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary transition-opacity duration-700"
      style={{ opacity: progress === 100 ? 0 : 1, transitionDelay: "2s" }}
    >
      <h1 className="font-serif text-5xl font-extrabold tracking-tight text-primary-foreground md:text-7xl">
        EDGARS AR STORE
      </h1>
      <p className="mt-5 text-sm font-normal uppercase tracking-[0.2em] text-primary-foreground/70 md:text-lg md:tracking-[0.25em]">
        Digital Runway Experience
      </p>
      <div className="mt-10 h-0.5 w-48 overflow-hidden rounded-full bg-primary-foreground/20 md:w-72">
        <div
          className="h-full bg-rose transition-all duration-[2500ms] ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
