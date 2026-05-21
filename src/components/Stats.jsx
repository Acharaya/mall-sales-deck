import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { stats } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Counter = ({ value, prefix = '', suffix = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (isInView) {
      let start = 0
      const end = value
      const duration = 2000 // 2 seconds
      const startTime = performance.now()

      const animate = (currentTime) => {
        const elapsedTime = currentTime - startTime
        const progress = Math.min(elapsedTime / duration, 1)
        
        // Easing function: easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4)
        
        // Handle decimals
        if (Number.isInteger(value)) {
          setCount(Math.floor(easeProgress * end))
        } else {
          setCount((easeProgress * end).toFixed(1))
        }

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setCount(end)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [isInView, value])

  return (
    <span ref={ref} className="text-5xl md:text-6xl font-bold text-brand-gold text-glow">
      {prefix}{count}{suffix}
    </span>
  )
}

const Stats = () => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation()

  return (
    <section className="py-24 bg-brand-black border-y border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              variants={variants}
              className="bg-brand-gray p-8 rounded-2xl border-t-2 border-brand-gold relative overflow-hidden group"
            >
              {/* Hover effect glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-brand-gold shadow-[0_0_20px_2px_rgba(201,168,76,0.5)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="mb-4">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <h3 className="text-brand-white text-lg font-medium tracking-wide uppercase">
                {stat.label}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
