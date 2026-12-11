import React from 'react'

// Importing all 7 of your local images
import allTrucksImg from '../assets/All_trucks.jpg'
import bus1Img from '../assets/bus_1.jpg'
import bus2Img from '../assets/bus_2.jpg'
import car1Img from '../assets/car_1.jpg'
import hyvaTipperImg from '../assets/hyva_tipper_1.jpg'
import krainImg from '../assets/krain_1.jpg'
import tataPrimaImg from '../assets/tata-prima-1.jpg'

const CircularGallery = () => {
  // We duplicate the array so the infinite scroll loop is seamless
  const baseImages = [
    { src: allTrucksImg, alt: 'All Trucks Fleet' },
    { src: bus1Img, alt: 'Luxury Bus 1' },
    { src: bus2Img, alt: 'Luxury Bus 2' },
    { src: car1Img, alt: 'Krain Car' },
    { src: hyvaTipperImg, alt: 'Hyva Tipper' },
    { src: krainImg, alt: 'Krain SUV' },
    { src: tataPrimaImg, alt: 'Tata Prima Truck' },
  ]

  // Duplicate to make the marquee smooth
  const marqueeImages = [...baseImages, ...baseImages, ...baseImages]

  return (
    <section className="section-padding bg-ivory-100 relative overflow-hidden">
      {/* Background Decor */}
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
            From Tata Haiwa trucks to container dumpers and passenger buses — explore our full-size fleet.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full overflow-hidden flex">
        {/* Gradient edges for smooth fade-in/out */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-ivory-100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-ivory-100 to-transparent z-10 pointer-events-none"></div>

        {/* The moving track */}
        <div className="flex gap-6 animate-marquee w-max hover:[animation-play-state:paused] px-3">
          {marqueeImages.map((img, i) => (
            <div 
              key={i} 
              className="group relative w-72 sm:w-96 h-64 sm:h-72 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 flex-shrink-0 cursor-pointer border border-stone-300"
            >
              {/* Image */}
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                loading="lazy"
              />
              
              {/* Dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800/80 via-charcoal-800/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              {/* Title Text */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-ivory-100 text-xl font-bold translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </h3>
                <div className="w-10 h-1 bg-terra-500 mt-2 rounded-full w-0 group-hover:w-16 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CircularGallery