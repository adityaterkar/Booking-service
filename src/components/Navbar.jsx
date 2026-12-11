import { useState, useEffect } from 'react'
import { Menu, X, Bus, Phone } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'
import ThemeSwitcher from './ThemeSwitcher'

const Navbar = ({ onBookNow }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const bookRef = useMagnetic(0.25)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-700 ${
        scrolled
          ? 'bg-ivory-100/95 backdrop-blur-xl shadow-lg shadow-petrol-900/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="bg-petrol-600 p-2 rounded-lg group-hover:rotate-[360deg] transition-transform duration-700">
              <Bus className="w-6 h-6 text-ivory-100" />
            </div>
            <span className={`text-xl font-bold ${scrolled ? 'text-charcoal-700' : 'text-ivory-100'}`}>
              Transit<span className="text-terra-500">Pro</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative font-medium group transition-colors ${
                  scrolled ? 'text-charcoal-700 hover:text-petrol-600' : 'text-ivory-100 hover:text-terra-400'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-terra-500 group-hover:w-full transition-all duration-500"></span>
              </a>
            ))}

            <ThemeSwitcher scrolled={scrolled} />

            <a
              href="tel:9270425062"
              className={`hidden lg:flex items-center gap-2 text-sm font-semibold ${
                scrolled ? 'text-petrol-600' : 'text-terra-400'
              }`}
            >
              <Phone className="w-4 h-4" /> 9270425062
            </a>
            <button ref={bookRef} onClick={onBookNow} className="btn-accent text-sm py-2.5">
              Book Now
            </button>
          </div>

          <button
            className={`md:hidden ${scrolled ? 'text-charcoal-700' : 'text-ivory-100'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 bg-ivory-100 rounded-2xl shadow-2xl p-4 space-y-2 animate-slide-down border border-stone-300">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2.5 px-4 text-charcoal-700 hover:bg-stone-200 hover:text-petrol-600 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-stone-300">
              <ThemeSwitcher scrolled />
            </div>
            <button onClick={onBookNow} className="btn-accent w-full mt-2">
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar