"use client"
import { AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import Stairs from './Stairs'

const StairTransition = () => {
  const pathname = usePathname()
  const [navigation, setNavigation] = useState({ pathname, count: 0 })

  if (navigation.pathname !== pathname) {
    setNavigation({ pathname, count: navigation.count + 1 })
  }

  if (navigation.count === 0) return null

  return (
    <>
      <AnimatePresence mode='wait'>
        <div key={pathname}>
          <div className="fixed top-0 left-0 h-screen w-screen pointer-events-none z-40 flex">
            <Stairs />
          </div>
        </div>
      </AnimatePresence>
    </>
  )
}

export default StairTransition
