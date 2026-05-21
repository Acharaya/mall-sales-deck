import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const Modal = ({ interest, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    interest: interest || 'General',
    message: ''
  })
  
  const [submitted, setSubmitted] = useState(false)

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate API call
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Auto close after 3 seconds
    setTimeout(() => {
      onClose()
    }, 3000)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-brand-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-brand-gray w-full max-w-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-brand-muted hover:text-brand-white transition-colors z-10"
          >
            <X size={24} />
          </button>

          <div className="p-8 md:p-12">
            {submitted ? (
              <div className="text-center py-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <svg className="w-10 h-10 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </motion.div>
                <h3 className="text-3xl font-bold text-brand-white mb-4">Request Received</h3>
                <p className="text-brand-muted text-lg">
                  Thank you for your interest. A member of our executive team will be in touch shortly.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-3xl font-bold text-brand-white mb-2">
                  Start a <span className="text-brand-gold">Conversation</span>
                </h3>
                <p className="text-brand-muted mb-8">
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-brand-muted font-medium">Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-gold/50 transition-colors"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-brand-muted font-medium">Company</label>
                      <input 
                        type="text" 
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-gold/50 transition-colors"
                        placeholder="Brand Inc."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-brand-muted font-medium">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-gold/50 transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-brand-muted font-medium">Area of Interest</label>
                    <select 
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-gold/50 transition-colors appearance-none"
                    >
                      <option value="General">General Inquiry</option>
                      <option value="Leasing Inquiry - Luxury">Leasing - Luxury</option>
                      <option value="Leasing Inquiry - Retail">Leasing - Retail</option>
                      <option value="Leasing Inquiry - F&B">Leasing - Food & Beverage</option>
                      <option value="Leasing Inquiry - Pop-Up">Leasing - Pop-Up / Kiosk</option>
                      <option value="Sponsorship - Presenting Partner">Sponsorship - Presenting</option>
                      <option value="Sponsorship - Category Partner">Sponsorship - Category</option>
                      <option value="Sponsorship - Activation Partner">Sponsorship - Activation</option>
                      <option value="Event Booking">Event Booking</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-brand-muted font-medium">Message (Optional)</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-gold/50 transition-colors resize-none"
                      placeholder="Tell us a bit about your goals..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-brand-gold text-brand-black font-bold rounded-xl hover:bg-brand-goldLight transition-colors mt-4"
                  >
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Modal
