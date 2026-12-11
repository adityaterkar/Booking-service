import { useEffect, useState } from 'react'
import { ArrowRight, Shield, Clock, MapPin, Phone } from 'lucide-react'
import ParticleField from './ParticleField'
import SplitText from './SplitText'
import { useMagnetic } from '../hooks/useMagnetic'

const Hero = ({ onBookNow }) => {
  const [y, setY] = useState(0)
  const ctaRef = useMagnetic(0.3)

  useEffect(() => {
    const onScroll = () => setY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-petrol-800 via-petrol-700 to-petrol-600"
        style={{ transform: `translateY(${y * 0.4}px)` }}
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&w=1600')] bg-cover bg-center opacity-20 animate-ken-burns"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-petrol-800/50 to-petrol-800"></div>
      </div>

      <ParticleField />

      <div className="absolute top-20 left-10 w-72 h-72 bg-terra-500/25 blur-3xl animate-float animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-petrol-400/25 blur-3xl animate-float delay-500 animate-blob"></div>

      <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10 pt-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-ivory-100/10 backdrop-blur-md border border-ivory-100/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-terra-400 rounded-full animate-pulse"></span>
            <span className="text-ivory-100 text-sm">Trusted by 10,000+ customers across Maharashtra</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-ivory-100 mb-6 leading-[1.05]">
            <SplitText text="Your Journey," />
            <br />
            <span className="gradient-text">
              <SplitText text="Our Priority" delay={0.6} />
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-ivory-200/85 mb-10 max-w-2xl mx-auto animate-fade-in delay-700">
            Book premium buses, Tata Haiwa trucks, Krain vans, and Dumpers for any occasion.
            Safe, comfortable, and affordable transportation at your fingertips.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up delay-500">
            <button ref={ctaRef} onClick={onBookNow} className="btn-accent text-lg group">
              Book Your Ride
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#fleet" className="btn-secondary text-lg">View Our Fleet</a>
          </div>

          <a
            href="tel:9270425062"
            className="inline-flex items-center gap-2 text-terra-400 hover:text-terra-300 font-semibold animate-pulse-glow rounded-full px-6 py-2.5 border border-terra-500/50 animate-slide-up delay-700"
          >
            <Phone className="w-4 h-4" /> Call us: 9270425062
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-14">
            {[
              { icon: Shield, title: 'Safe & Secure', desc: 'Verified drivers & vehicles' },
              { icon: Clock,  title: '24/7 Service',  desc: 'Round the clock availability' },
              { icon: MapPin, title: 'Wide Coverage', desc: 'All major routes covered' },
            ].map((item, i) => (
              <div
                key={i}
                className={`glass rounded-2xl p-5 text-center hover:bg-ivory-100/20 transition-colors duration-500 animate-slide-up delay-${(i + 1) * 200}`}
              >
                <item.icon className="w-8 h-8 text-terra-400 mx-auto mb-2" />
                <h3 className="text-ivory-100 font-semibold text-sm">{item.title}</h3>
                <p className="text-ivory-200/70 text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero