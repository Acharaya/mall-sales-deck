import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const Hero = ({ openModal }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }
    }
  }

  const scrollToNext = () => {
    const statsSection = document.getElementById('stats')
    if (statsSection) {
      window.scrollTo({
        top: statsSection.offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient / Particles Placeholder */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gray via-brand-black to-brand-black"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight"
          >
            AMERICA'S <br/>
            <span className="relative inline-block">
              DESTINATION
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
                className="absolute -bottom-2 left-0 w-full h-1 bg-brand-gold origin-left"
              ></motion.span>
            </span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-brand-muted mb-12 font-light"
          >
            40 Million Visitors. 5.6 Million Sq Ft. One Address.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <button 
              onClick={() => openModal('General')}
              className="px-8 py-4 bg-brand-gold text-brand-black font-semibold rounded-full hover:bg-brand-goldLight transition-colors w-full sm:w-auto"
            >
              Explore the Opportunity
            </button>
            <button 
              onClick={scrollToNext}
              className="px-8 py-4 bg-transparent border border-white/20 text-brand-white font-semibold rounded-full hover:bg-white/5 hover:border-white/40 transition-all w-full sm:w-auto"
            >
              Discover More
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer text-brand-muted hover:text-brand-white transition-colors"
        onClick={scrollToNext}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
