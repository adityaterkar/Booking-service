import { useRef, useState, useEffect } from 'react'

// Import all your local images
import allTrucksImg from '../assets/All_trucks.jpg'
import bus1Img from '../assets/bus_1.jpg'
import bus2Img from '../assets/bus_2.jpg'
import car1Img from '../assets/car_1.jpg'
import hyvaTipperImg from '../assets/hyva_tipper_1.jpg'
import krainImg from '../assets/krain_1.jpg'
import tataPrimaImg from '../assets/tata-prima-1.jpg'

const CircularGallery = () => {
  const trackRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const baseImages = [
    { src: allTrucksImg, alt: 'All Trucks Fleet' },
    { src: bus1Img, alt: 'Luxury Bus 1' },
    { src: bus2Img, alt: 'Luxury Bus 2' },
    { src: car1Img, alt: 'Premium Car' },
    { src: hyvaTipperImg, alt: 'Hyva Tipper' },
    { src: krainImg, alt: 'Krain SUV' },
    { src: tataPrimaImg, alt: 'Tata Prima Truck' },
  ]

  // Duplicate the array 3 times to ensure a seamless infinite loop
  const marqueeImages = [...baseImages, ...baseImages, ...baseImages]

  // --- DRAG TO SCROLL LOGIC ---
  const onMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - trackRef.current.offsetLeft)
    setScrollLeft(trackRef.current.scrollLeft)
  }
  const onMouseLeave = () => setIsDragging(false)
  const onMouseUp = () => setIsDragging(false)
  const onMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    const walk = (x - startX) * 2 // Scroll-fast multiplier
    trackRef.current.scrollLeft = scrollLeft - walk
  }

  // Handle touch (mobile) natively
  const onTouchStart = () => setIsDragging(true)
  const onTouchEnd = () => setIsDragging(false)

  return (
    <section className="section-padding bg-ivory-100 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-petrol-500/10 blur-3xl animate-float animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-terra-500/10 blur-3xl animate-float delay-500 animate-blob"></div>

      <div className="container-custom relative z-10 mb-12">
        <div className="text-center reveal">
          <span className="text-petrol-600 font-semibold text-sm uppercase tracking-wider">
            Our Fleet in Motion
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-4">
            Every Vehicle, <span className="text-petrol-600">Every Journey</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto">
            Grab and drag to explore our full-size fleet, or let it auto-scroll.
          </p>
        </div>
      </div>

      <div 
        className="relative w-full overflow-hidden group"
        onMouseEnter={() => setIsDragging(true)}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Edge fade gradients */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-ivory-100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-ivory-100 to-transparent z-10 pointer-events-none"></div>

        {/* The scrollable container */}
        <div 
          ref={trackRef}
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          // Hide scrollbar, make it scrollable
          className={`flex gap-6 overflow-x-auto scrollbar-hide px-3 pb-8 pt-2 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          {/* The moving track (CSS animation applied here) */}
          <div className="flex gap-6 animate-marquee w-max">
            {marqueeImages.map((img, i) => (
              <div 
                key={i} 
                className="group/card relative w-72 sm:w-96 h-64 sm:h-72 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 flex-shrink-0 border border-stone-300 pointer-events-none"
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110" 
                  loading="lazy"
                  draggable="false" // Prevents browser image drag
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800/80 via-charcoal-800/20 to-transparent opacity-80 group-hover/card:opacity-90 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-ivory-100 text-xl font-bold translate-y-2 group-hover/card:translate-y-0 transition-transform duration-300">
                    {img.alt}
                  </h3>
                  <div className="h-1 bg-terra-500 mt-2 rounded-full w-0 group-hover/card:w-16 transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CircularGallery