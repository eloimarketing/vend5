import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import MarketOpportunity from './components/MarketOpportunity'
import Technology from './components/Technology'
import Opportunity from './components/Opportunity'
import Roadmap from './components/Roadmap'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress scrollY={scrollY} />
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <MarketOpportunity />
        <Technology />
        <Opportunity />
        <Roadmap />
        <ContactForm />
      </main>
      
      <Footer />
    </div>
  )
}

export default App 