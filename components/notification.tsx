"use client"

import { useStore } from "@/lib/store-context"
import { CheckCircle, AlertCircle, Info, X } from "lucide-react"

export function Notification() {
  const { notification } = useStore()

  if (!notification || !notification.message) return null

  const config = {
    success: { icon: CheckCircle, bg: "bg-green-500" },
    error: { icon: AlertCircle, bg: "bg-red-500" },
    info: { icon: Info, bg: "bg-blue-500" },
  }
  const { icon: Icon, bg } = config[notification.type]

  return (
    <div className={`fixed right-5 top-24 z-[10000] flex max-w-sm items-center gap-3 rounded-xl px-5 py-4 font-medium text-white shadow-lg animate-in slide-in-from-right ${bg}`}>
      <Icon className="h-5 w-5 shrink-0" />
      <span className="text-sm">{notification.message}</span>
    </div>
  )
}
