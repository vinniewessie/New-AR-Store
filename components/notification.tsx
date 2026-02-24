"use client"

import { useStore } from "@/lib/store-context"
import { CheckCircle, AlertCircle, Info, X } from "lucide-react"

export function Notification() {
  const { notification, showNotification } = useStore()

  if (!notification) return null

  const icons = {
    success: <CheckCircle className="h-5 w-5 shrink-0" />,
    error: <AlertCircle className="h-5 w-5 shrink-0" />,
    info: <Info className="h-5 w-5 shrink-0" />,
  }

  const bgColors = {
    success: "bg-success",
    error: "bg-rose",
    info: "bg-info",
  }

  return (
    <div
      className={`fixed right-5 top-24 z-[10000] flex max-w-sm items-center gap-3 rounded-lg px-5 py-4 font-medium text-primary-foreground shadow-lg animate-in slide-in-from-right ${bgColors[notification.type]}`}
    >
      {icons[notification.type]}
      <span className="text-sm">{notification.message}</span>
      <button
        onClick={() => showNotification("", "info")}
        className="ml-2 shrink-0 rounded-full p-0.5 transition-colors hover:bg-primary-foreground/20"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
