import { useInView } from 'framer-motion'
import { useRef } from 'react'

export const useScrollAnimation = (options = {}) => {
  const mergedOptions = { once: true, margin: "-100px", ...options }
  const ref = useRef(null)
  const isInView = useInView(ref, mergedOptions)

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98] // custom cinematic easing
      }
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  return { ref, isInView, variants, staggerContainer }
}
