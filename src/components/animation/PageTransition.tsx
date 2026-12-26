"use client"

import { useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { usePathname } from "next/navigation"

const PageTransition = ({
  children
  }:{
    children: ReactNode
  }) => {
    const pathname = usePathname()
    const [navigation, setNavigation] = useState({ pathname, count: 0 })

    if (navigation.pathname !== pathname) {
      setNavigation({ pathname, count: navigation.count + 1 })
    }

    if (navigation.count === 0) return <>{children}</>

  return (
    <AnimatePresence>
      <div key={pathname}>
        <motion.div 
          initial={{ opacity: 1 }}
          animate={{ 
            opacity: 0,
            transition: { delay: 1, duration: 0.4, ease: "easeInOut" }
          }}
          className="h-screen w-screen fixed top-0  bg-zinc-950 pointer-events-none"
        />
        {children}
      </div>  
    </AnimatePresence>
  )
}

export default PageTransition
