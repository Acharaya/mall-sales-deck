import { motion } from 'framer-motion'
import { eventTypes } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Calendar, Monitor, Users } from 'lucide-react'

const Events = () => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation({ margin: "-10%" })

  const eventStats = [
    { icon: Calendar, value: '400+', label: 'Events per Year' },
    { icon: Monitor, value: 'National', label: 'Media Reach' },
    { icon: Users, value: '12,000', label: 'Sq Ft Rotunda Space' }
  ]

  return (
    <section className="py-32 bg-brand-gray border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header & Stats */}
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <motion.h2 variants={variants} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              The <span className="text-brand-gold">Stage</span> is Yours
            </motion.h2>
            <motion.p variants={variants} className="text-xl text-brand-muted max-w-2xl mx-auto font-light">
              From intimate celebrity signings to massive brand activations, MOA is a premier venue for engaging audiences directly.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-brand-black p-8 md:p-12 rounded-3xl border border-white/5">
            {eventStats.map((stat, index) => (
              <motion.div key={index} variants={variants} className="flex flex-col items-center text-center p-4">
                <stat.icon className="w-10 h-10 text-brand-gold mb-6" />
                <h4 className="text-3xl font-bold text-brand-white mb-2">{stat.value}</h4>
                <p className="text-brand-muted uppercase tracking-widest text-sm font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Event Types */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {eventTypes.map((type, index) => (
            <motion.div 
              key={index}
              variants={variants}
              className="bg-brand-black p-8 rounded-2xl border border-white/5 flex flex-col h-full group"
            >
              <div className="mb-8">
                <type.icon className="w-10 h-10 text-brand-gold" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-white group-hover:text-brand-goldLight transition-colors">
                {type.name}
              </h3>
              <p className="text-brand-muted mb-8 flex-grow">
                {type.desc}
              </p>
              <button className="text-left font-semibold text-brand-white group-hover:text-brand-gold flex items-center transition-colors">
                Learn More <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Events
