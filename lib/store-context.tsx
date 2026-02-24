"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  description: string
  arEnabled: boolean
  colors: string[]
  colorCodes: string[]
  sizes: string[]
}

export interface CartItem extends Product {
  quantity: number
  selectedColor: string
  selectedSize: string
}

interface StoreContextType {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, change: number) => void
  clearCart: () => void
  cartTotal: number
  cartSubtotal: number
  cartTax: number
  cartShipping: number
  cartItemCount: number
  notification: { message: string; type: "info" | "success" | "error" } | null
  showNotification: (message: string, type?: "info" | "success" | "error") => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  checkoutOpen: boolean
  setCheckoutOpen: (open: boolean) => void
  receiptOpen: boolean
  setReceiptOpen: (open: boolean) => void
  receiptData: ReceiptData | null
  setReceiptData: (data: ReceiptData | null) => void
  arOpen: boolean
  setArOpen: (open: boolean) => void
  arProduct: Product | null
  setArProduct: (product: Product | null) => void
}

export interface ReceiptData {
  receiptNumber: string
  date: string
  paymentMethod: string
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [notification, setNotification] = useState<StoreContextType["notification"]>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [receiptOpen, setReceiptOpen] = useState(false)
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null)
  const [arOpen, setArOpen] = useState(false)
  const [arProduct, setArProduct] = useState<Product | null>(null)

  const showNotification = useCallback((message: string, type: "info" | "success" | "error" = "info") => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }, [])

  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [
        ...prev,
        { ...product, quantity: 1, selectedColor: product.colors[0], selectedSize: product.sizes[0] },
      ]
    })
    showNotification(`${product.name} added to cart!`, "success")
  }, [showNotification])

  const removeFromCart = useCallback((productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: number, change: number) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === productId)
      if (!item) return prev
      if (item.quantity + change <= 0) return prev.filter((i) => i.id !== productId)
      return prev.map((i) => (i.id === productId ? { ...i, quantity: i.quantity + change } : i))
    })
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartTax = cartSubtotal * 0.155
  const cartShipping = cart.length > 0 ? 10.0 : 0
  const cartTotal = cartSubtotal + cartTax + cartShipping
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <StoreContext.Provider
      value={{
        cart, addToCart, removeFromCart, updateQuantity, clearCart,
        cartTotal, cartSubtotal, cartTax, cartShipping, cartItemCount,
        notification, showNotification,
        sidebarOpen, setSidebarOpen,
        cartOpen, setCartOpen,
        checkoutOpen, setCheckoutOpen,
        receiptOpen, setReceiptOpen,
        receiptData, setReceiptData,
        arOpen, setArOpen,
        arProduct, setArProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error("useStore must be used within StoreProvider")
  return context
}
