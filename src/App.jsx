import React, { useState, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Modal from './components/Modal'

// Lazy load sections below the fold for performance
const Stats = React.lazy(() => import('./components/Stats'))
const WhyMall = React.lazy(() => import('./components/WhyMall'))
const Retail = React.lazy(() => import('./components/Retail'))
const Entertainment = React.lazy(() => import('./components/Entertainment'))
const Events = React.lazy(() => import('./components/Events'))
const Sponsorship = React.lazy(() => import('./components/Sponsorship'))
const Leasing = React.lazy(() => import('./components/Leasing'))
const Closing = React.lazy(() => import('./components/Closing'))

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalInterest, setModalInterest] = useState('General')

  const openModal = (interest) => {
    setModalInterest(interest)
    setModalOpen(true)
  }

  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      <main>
        <div id="home"><Hero openModal={openModal} /></div>
        
        <Suspense fallback={<div className="h-screen flex items-center justify-center text-brand-gold">Loading...</div>}>
          <div id="stats"><Stats /></div>
          <div id="why-mall"><WhyMall /></div>
          <div id="retail"><Retail /></div>
          <div id="entertainment"><Entertainment /></div>
          <div id="events"><Events /></div>
          <div id="sponsorship"><Sponsorship openModal={openModal} /></div>
          <div id="leasing"><Leasing openModal={openModal} /></div>
          <div id="closing"><Closing openModal={openModal} /></div>
        </Suspense>
      </main>

      {modalOpen && (
        <Modal 
          interest={modalInterest} 
          onClose={() => setModalOpen(false)} 
        />
      )}
    </div>
  )
}

export default App
