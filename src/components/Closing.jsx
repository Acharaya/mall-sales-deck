import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Closing = ({ openModal }) => {
  const { ref, isInView, variants } = useScrollAnimation()

  return (
    <section className="py-32 md:py-48 bg-brand-black relative flex items-center justify-center border-t border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gray/50 via-brand-black to-brand-black pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
        >
          <motion.h2 
            variants={variants}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-8"
          >
            Your Brand. <br />
            <span className="text-brand-gold">America's Stage.</span>
          </motion.h2>
          
          <motion.p 
            variants={variants}
            className="text-xl md:text-2xl text-brand-muted font-light mb-16"
          >
            Join the world's most innovative brands in creating unforgettable experiences for 40 million annual visitors.
          </motion.p>

          <motion.div 
            variants={variants}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <button 
              onClick={() => openModal('Leasing Inquiry')}
              className="px-8 py-4 bg-brand-gold text-brand-black font-semibold rounded-full hover:bg-brand-goldLight transition-colors"
            >
              Leasing Inquiry
            </button>
            <button 
              onClick={() => openModal('Sponsorship')}
              className="px-8 py-4 bg-transparent border border-brand-gold/50 text-brand-gold font-semibold rounded-full hover:bg-brand-gold/10 transition-colors"
            >
              Partnership Conversation
            </button>
            <button 
              onClick={() => openModal('Event Booking')}
              className="px-8 py-4 bg-transparent border border-white/20 text-brand-white font-semibold rounded-full hover:bg-white/10 hover:border-white/40 transition-colors"
            >
              Event Booking
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Closing
