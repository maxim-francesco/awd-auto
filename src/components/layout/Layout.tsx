"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useLocation } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"
import MobileBottomNav from "./MobileBottomNav"
import FloatingWhatsAppButton from "../ui/FloatingWhatsAppButton"
import FloatingSocialLinks from "../ui/FloatingSocialLinks"


interface LayoutProps {
  children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <MobileBottomNav />
      <FloatingWhatsAppButton />
      <FloatingSocialLinks />
    </div>
  )
}

export default Layout
