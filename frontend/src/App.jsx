import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProofBar from './components/ProofBar'
import MapSection from './components/MapSection'
import Products from './components/Products'
import './index.css'

function App() {

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="tracked-sections" style={{ position: 'relative', background: 'var(--bg-card)' }}>
          <ProofBar />
          <MapSection />
          <Products />
        </div>
      </main>
    </div>
  )
}

export default App
