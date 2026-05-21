import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { leasingTabs } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { CheckCircle2 } from 'lucide-react'

const Leasing = ({ openModal }) => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation({ margin: "-10%" })
  const [activeTab, setActiveTab] = useState(leasingTabs[0].id)

  const currentTab = leasingTabs.find(tab => tab.id === activeTab)

  return (
    <section className="py-32 bg-brand-gray border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.h2 variants={variants} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Leasing <span className="text-brand-gold">Opportunities</span>
          </motion.h2>
          <motion.p variants={variants} className="text-xl text-brand-muted max-w-2xl font-light">
            Find the perfect space for your concept. We offer flexible footprints across specialized districts.
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-brand-black border border-white/10 rounded-3xl overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="flex flex-wrap border-b border-white/10">
            {leasingTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[120px] py-6 px-4 text-lg font-semibold transition-all relative ${
                  activeTab === tab.id ? 'text-brand-gold bg-white/5' : 'text-brand-muted hover:text-brand-white hover:bg-white/5'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gold"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-16 min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-12"
              >
                <div>
                  <h3 className="text-3xl font-bold text-brand-white mb-6">
                    {currentTab.label} Spaces
                  </h3>
                  <p className="text-xl text-brand-muted leading-relaxed mb-8 font-light">
                    {currentTab.pitch}
                  </p>
                  
                  <div className="inline-block px-6 py-3 border border-brand-gold/30 rounded-xl bg-brand-gold/5 text-brand-gold font-medium mb-10">
                    {currentTab.sqft}
                  </div>
                  
                  <button 
                    onClick={() => openModal(`Leasing Inquiry - ${currentTab.label}`)}
                    className="px-8 py-4 bg-brand-white text-brand-black font-bold rounded-full hover:bg-brand-gold transition-colors w-full sm:w-auto"
                  >
                    Inquire About Availability
                  </button>
                </div>

                <div className="bg-brand-gray rounded-2xl p-8 border border-white/5">
                  <h4 className="text-xl font-bold text-brand-white mb-6 border-b border-white/10 pb-4">
                    Key Advantages
                  </h4>
                  <ul className="space-y-6">
                    {currentTab.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center text-lg text-brand-muted">
                        <CheckCircle2 className="w-6 h-6 text-brand-gold mr-4 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Leasing
