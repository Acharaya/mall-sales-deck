import { motion } from 'framer-motion'
import { useRef } from 'react'
import { entertainmentAttractions } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Play } from 'lucide-react'

const Entertainment = () => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation({ margin: "-10%" })
  const scrollContainerRef = useRef(null)

  return (
    <section className="py-20 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <motion.h2 variants={variants} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="text-brand-gold">Entertainment</span> at Scale
            </motion.h2>
            <motion.p variants={variants} className="text-xl text-brand-muted font-light">
              We blur the line between shopping and experience. Our attractions drive longer dwell times and massive repeat visitation.
            </motion.p>
          </div>
          <motion.div variants={variants}>
            <p className="text-2xl font-bold italic tracking-wider text-brand-white border-l-4 border-brand-gold pl-6 py-2">
              "No mall on earth offers this."
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Horizontal Scroll Area */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="pl-6 md:pl-12 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]"
      >
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-16 pt-6 pr-12 hide-scrollbar snap-x snap-mandatory"
        >
          {entertainmentAttractions.map((attraction, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="min-w-[300px] md:min-w-[400px] bg-brand-gray rounded-2xl border border-white/5 p-8 flex-shrink-0 snap-center group relative overflow-hidden hover:border-brand-gold/30 transition-colors"
            >
              {/* Subtle background image or pattern based on index */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150`}></div>
              
              <div className="bg-brand-black w-14 h-14 rounded-full flex items-center justify-center mb-8 border border-white/10 group-hover:border-brand-gold/50">
                <Play className="w-5 h-5 text-brand-gold ml-1" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-brand-white relative z-10">
                {attraction.name}
              </h3>
              <p className="text-brand-muted relative z-10">
                {attraction.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Entertainment
