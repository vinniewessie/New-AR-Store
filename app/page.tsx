"use client"

import { StoreProvider } from "@/lib/store-context"
import { SplashScreen } from "@/components/splash-screen"
import { Notification } from "@/components/notification"
import { SiteHeader } from "@/components/site-header"
import { SidebarNav } from "@/components/sidebar-nav"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { ProductViewer } from "@/components/product-viewer"
import { ProductGrid } from "@/components/product-grid"
import { PaymentSection } from "@/components/payment-section"
import { CartModal } from "@/components/cart-modal"
import { CheckoutModal } from "@/components/checkout-modal"
import { ReceiptModal } from "@/components/receipt-modal"
import { ARViewer } from "@/components/ar-viewer"
import { VirtualTryOn } from "@/components/virtual-tryon"
import { StoreTour } from "@/components/store-tour"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <StoreProvider>
      <SplashScreen />
      <Notification />
      <SidebarNav />
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StoreTour />
        <ProductViewer />
        <ProductGrid />
        <VirtualTryOn />
        <PaymentSection />
      </main>
      <SiteFooter />
      <CartModal />
      <CheckoutModal />
      <ReceiptModal />
      <ARViewer />
    </StoreProvider>
  )
}
