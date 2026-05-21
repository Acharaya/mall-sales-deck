import { motion } from 'framer-motion'
import { retailCategories } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Retail = () => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation({ margin: "-10%" })

  return (
    <section className="py-32 bg-brand-gray relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.h2 variants={variants} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            The Ultimate <span className="text-brand-gold">Retail Mix</span>
          </motion.h2>
          <motion.p variants={variants} className="text-xl text-brand-muted max-w-2xl mx-auto font-light">
            With over 500 stores, we curate a dynamic ecosystem where luxury brands, emerging concepts, and global flagships thrive together.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {retailCategories.map((category, index) => (
            <motion.div 
              key={index} 
              variants={variants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-brand-black p-10 rounded-2xl border border-white/5 hover:border-brand-gold/50 transition-all duration-300 group box-glow"
            >
              <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-gold/10 transition-colors">
                <category.icon className="w-8 h-8 text-brand-white group-hover:text-brand-gold transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-white group-hover:text-brand-goldLight transition-colors">
                {category.name}
              </h3>
              <p className="text-brand-muted leading-relaxed">
                {category.pitch}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Retail
