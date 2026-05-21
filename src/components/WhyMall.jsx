import { motion } from 'framer-motion'
import { whyMallPoints } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const WhyMall = () => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation({ margin: "-10%" })

  return (
    <section className="py-32 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text & Points */}
          <motion.div 
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2 variants={variants} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Why <span className="text-brand-gold">Mall of America?</span>
            </motion.h2>
            <motion.p variants={variants} className="text-xl text-brand-muted mb-12 font-light leading-relaxed">
              We aren't just a shopping center. We are a global destination with unparalleled reach, year-round consistency, and massive scale.
            </motion.p>

            <div className="space-y-8">
              {whyMallPoints.map((point, index) => (
                <motion.div key={index} variants={variants} className="flex items-start group">
                  <div className="mt-1 mr-6 bg-white/5 p-4 rounded-xl group-hover:bg-brand-gold/10 transition-colors border border-white/5 group-hover:border-brand-gold/30">
                    <point.icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-brand-white group-hover:text-brand-gold transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-brand-muted leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative h-[600px] rounded-3xl overflow-hidden border border-white/10 group"
          >
            {/* Abstract visual representation instead of a placeholder image */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-gray to-brand-black flex items-center justify-center p-12">
              <div className="relative w-full h-full border border-brand-gold/20 rounded-full animate-[spin_60s_linear_infinite] flex items-center justify-center">
                <div className="absolute w-3/4 h-3/4 border border-brand-gold/40 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
                <div className="absolute w-1/2 h-1/2 border border-brand-gold/60 rounded-full shadow-[0_0_50px_rgba(201,168,76,0.3)] flex items-center justify-center bg-brand-black/50 backdrop-blur-sm">
                  <span className="text-brand-gold font-bold text-3xl tracking-widest">MOA</span>
                </div>
              </div>
            </div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}

export default WhyMall
