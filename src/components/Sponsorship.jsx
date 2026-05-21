import { motion } from 'framer-motion'
import { sponsorshipTiers } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Check } from 'lucide-react'

const Sponsorship = ({ openModal }) => {
  const { ref, isInView, staggerContainer, variants } = useScrollAnimation({ margin: "-10%" })

  return (
    <section className="py-32 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div 
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.h2 variants={variants} className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Strategic <span className="text-brand-gold">Partnerships</span>
          </motion.h2>
          <motion.p variants={variants} className="text-xl text-brand-muted max-w-2xl mx-auto font-light">
            Align your brand with America's most visited destination. We offer customized integrations that deliver measurable ROI.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center"
        >
          {sponsorshipTiers.map((tier, index) => (
            <motion.div 
              key={index}
              variants={variants}
              className={`relative rounded-3xl p-1 md:p-1.5 ${tier.highlight ? 'animate-shimmer' : 'bg-white/10'} transition-transform hover:-translate-y-2 duration-300`}
            >
              <div className="bg-brand-black w-full h-full rounded-[1.3rem] p-8 md:p-10 flex flex-col">
                <h3 className={`text-2xl font-bold mb-8 ${tier.highlight ? 'text-brand-gold' : 'text-brand-white'}`}>
                  {tier.name}
                </h3>
                
                <ul className="space-y-6 mb-12 flex-grow">
                  {tier.benefits.map((benefit, bIndex) => (
                    <li key={bIndex} className="flex items-start">
                      <div className={`mt-1 mr-4 rounded-full p-1 ${tier.highlight ? 'bg-brand-gold/20' : 'bg-white/5'}`}>
                        <Check className={`w-4 h-4 ${tier.highlight ? 'text-brand-gold' : 'text-brand-muted'}`} />
                      </div>
                      <span className="text-brand-muted leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => openModal(`Sponsorship - ${tier.name}`)}
                  className={`w-full py-4 rounded-full font-bold transition-all ${
                    tier.highlight 
                      ? 'bg-brand-gold text-brand-black hover:bg-brand-goldLight hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]' 
                      : 'bg-white/5 text-brand-white hover:bg-white/10'
                  }`}
                >
                  Start a Conversation
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Sponsorship
