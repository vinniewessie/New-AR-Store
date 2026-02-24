"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"

export interface DBProduct {
  id: string
  name: string
  description: string
  price: number
  category: string
  image_url: string
  colors: string[]
  sizes: string[]
  stock_s: number
  stock_m: number
  stock_l: number
  stock_xl: number
  stock_xxl: number
  ar_enabled: boolean
  featured: boolean
}

export interface CartItem {
  productId: string
  name: string
  price: number
  image_url: string
  quantity: number
  selectedColor: string
  selectedSize: string
}

interface StoreContextType {
  products: DBProduct[]
  cart: CartItem[]
  addToCart: (product: DBProduct, size: string, color: string) => void
  removeFromCart: (productId: string, size: string) => void
  updateQuantity: (productId: string, size: string, change: number) => void
  clearCart: () => void
  cartTotal: number
  cartSubtotal: number
  cartTax: number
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
  arProduct: DBProduct | null
  setArProduct: (product: DBProduct | null) => void
  tryOnOpen: boolean
  setTryOnOpen: (open: boolean) => void
  tourOpen: boolean
  setTourOpen: (open: boolean) => void
}

export interface ReceiptData {
  receiptNumber: string
  date: string
  paymentMethod: string
  paymentProvider: string
  items: CartItem[]
  subtotal: number
  tax: number
  total: number
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function getStockForSize(product: DBProduct, size: string): number {
  const key = `stock_${size.toLowerCase()}` as keyof DBProduct
  return (product[key] as number) || 0
}

export function getTotalStock(product: DBProduct): number {
  return (product.stock_s || 0) + (product.stock_m || 0) + (product.stock_l || 0) + (product.stock_xl || 0) + (product.stock_xxl || 0)
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<DBProduct[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [notification, setNotification] = useState<StoreContextType["notification"]>(null)

  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then(data => {
      if (Array.isArray(data)) setProducts(data)
    }).catch(() => {})
  }, [])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [receiptOpen, setReceiptOpen] = useState(false)
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null)
  const [arOpen, setArOpen] = useState(false)
  const [arProduct, setArProduct] = useState<DBProduct | null>(null)
  const [tryOnOpen, setTryOnOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)

  const showNotification = useCallback((message: string, type: "info" | "success" | "error" = "info") => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }, [])

  const addToCart = useCallback((product: DBProduct, size: string, color: string) => {
    const stock = getStockForSize(product, size)
    if (stock <= 0) {
      showNotification(`Size ${size} is out of stock`, "error")
      return
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id && item.selectedSize === size)
      if (existing) {
        if (existing.quantity >= stock) {
          showNotification(`Only ${stock} left in size ${size}`, "error")
          return prev
        }
        return prev.map((item) =>
          item.productId === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [
        ...prev,
        { productId: product.id, name: product.name, price: Number(product.price), image_url: product.image_url, quantity: 1, selectedColor: color, selectedSize: size },
      ]
    })
    showNotification(`${product.name} (${size}) added to cart!`, "success")
  }, [showNotification])

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.selectedSize === size)))
  }, [])

  const updateQuantity = useCallback((productId: string, size: string, change: number) => {
    setCart((prev) => {
      const item = prev.find((i) => i.productId === productId && i.selectedSize === size)
      if (!item) return prev
      if (item.quantity + change <= 0) return prev.filter((i) => !(i.productId === productId && i.selectedSize === size))
      return prev.map((i) => (i.productId === productId && i.selectedSize === size ? { ...i, quantity: i.quantity + change } : i))
    })
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartTax = cartSubtotal * 0.155
  const cartTotal = cartSubtotal + cartTax
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <StoreContext.Provider
      value={{
        products, cart, addToCart, removeFromCart, updateQuantity, clearCart,
        cartTotal, cartSubtotal, cartTax, cartItemCount,
        notification, showNotification,
        sidebarOpen, setSidebarOpen,
        cartOpen, setCartOpen,
        checkoutOpen, setCheckoutOpen,
        receiptOpen, setReceiptOpen,
        receiptData, setReceiptData,
        arOpen, setArOpen,
        arProduct, setArProduct,
        tryOnOpen, setTryOnOpen,
        tourOpen, setTourOpen,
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
