import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CircularGallery from './components/CircularGallery'
import Services from './components/Services'
import Fleet from './components/Fleet'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

function App() {
  useReveal()
  const openBooking = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-ivory-100">
      <Navbar onBookNow={openBooking} />
      <Hero onBookNow={openBooking} />
      <CircularGallery />
      <Services />
      <Fleet onBookNow={openBooking} />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App