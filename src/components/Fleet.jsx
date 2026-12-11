import { Users, Luggage, Fuel, Star, ArrowRight, Clock } from 'lucide-react'
import { useTilt } from '../hooks/useTilt'
import { useMagnetic } from '../hooks/useMagnetic'

// Import your original local images
import bharatBenzImg from '../assets/hyva_tipper_1.jpg'
import bus1Img from '../assets/bus_1.jpg'
import krainImg from '../assets/krain_1.jpg'
import tataPrimaImg from '../assets/tata-prima-1.jpg'
import carImg from '../assets/car_1.jpg' // Added the car image

const FleetCard = ({ v, i, onBookNow }) => {
  const ref = useTilt(6)
  const btnRef = useMagnetic(0.2)
  return (
    <div
      ref={ref}
      className="reveal card-3d bg-ivory-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl shadow-petrol-900/10 transition-shadow duration-500 group border border-stone-300 conic-border"
      style={{ transitionDelay: `${i * 100}ms` }}
    >
      <div className="relative h-52 overflow-hidden">
        <img src={v.image} alt={v.name} loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]" />
        <div className={`absolute inset-0 bg-gradient-to-t ${v.color} opacity-50`}></div>
        <div className="absolute top-3 right-3 bg-ivory-100 rounded-full px-2 py-1 flex items-center gap-1">
          <Star className="w-3 h-3 text-terra-500 fill-terra-500" />
          <span className="text-xs font-bold text-charcoal-700">{v.rating}</span>
        </div>
        <h3 className="absolute bottom-3 left-4 text-ivory-100 text-xl font-bold">{v.name}</h3>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
          <div><Users className="w-4 h-4 text-petrol-600 mx-auto mb-1" /><p className="text-xs text-charcoal-500">{v.capacity}</p></div>
          <div><Luggage className="w-4 h-4 text-petrol-600 mx-auto mb-1" /><p className="text-xs text-charcoal-500">{v.luggage}</p></div>
          <div><Fuel className="w-4 h-4 text-petrol-600 mx-auto mb-1" /><p className="text-xs text-charcoal-500">{v.fuel}</p></div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {v.features.map((f, j) => (
            <span key={j} className="text-xs bg-petrol-100 text-petrol-700 px-2 py-1 rounded-full">{f}</span>
          ))}
        </div>

        {/* Pricing Section for standard cards */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-300">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-petrol-600">{v.price}</span>
            <span className="text-xs text-charcoal-500">{v.priceLabel}</span>
            {v.secondaryPrice && (
              <span className="text-sm font-bold text-terra-500 mt-1">{v.secondaryPrice} <span className="text-xs text-charcoal-500 font-normal">{v.secondaryLabel}</span></span>
            )}
          </div>
          <button ref={btnRef} onClick={onBookNow}
            className="text-terra-500 hover:text-terra-600 text-sm font-semibold flex items-center gap-1 group/btn">
            Book <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  )
}

const Fleet = ({ onBookNow }) => {
  const vehicles = [
    { 
      name: 'BharatBenz Dumper', 
      image: bharatBenzImg, 
      capacity: 'Loads, Sand, Gravels', 
      luggage: 'Heavy Duty', 
      fuel: 'Diesel', 
      rating: 4.9, 
      price: '₹100',
      priceLabel: 'per km',
      features: ['GPS Tracking', 'Loading Ramp', 'Weather Cover', 'Insured'], 
      color: 'from-terra-500 to-terra-700', 
      featured: true 
    },
    { 
      name: 'Premium Bus',      
      image: bus1Img,     
      capacity: '50 Seats', 
      luggage: 'Large', 
      fuel: 'Diesel', 
      rating: 4.9, 
      price: '₹100', 
      priceLabel: 'per km',
      features: ['AC', 'WiFi', 'USB Charging', 'Entertainment'], 
      color: 'from-petrol-500 to-petrol-700' 
    },
    { 
      name: 'Krain Van',        
      image: krainImg,     
      capacity: '15 Seats', 
      luggage: 'Medium', 
      fuel: 'Petrol', 
      rating: 4.7, 
      price: '₹1500', 
      priceLabel: 'per hour',
      features: ['AC', 'Comfort Seats', 'Music System', 'First Aid'], 
      color: 'from-petrol-400 to-petrol-600' 
    },
    { 
      name: 'Tata Prima Dumper',           
      image: tataPrimaImg,  
      capacity: '20 Ton', 
      luggage: 'Heavy', 
      fuel: 'Diesel', 
      rating: 4.9, 
      price: '₹100', 
      priceLabel: 'per km',
      features: ['Heavy Duty', 'Hydraulic', 'GPS', 'Insured'], 
      color: 'from-terra-400 to-terra-600' 
    },
    { 
      name: 'Premium Car',           
      image: carImg,  
      capacity: '5 Seats', 
      luggage: 'Small', 
      fuel: 'Petrol/Diesel', 
      rating: 4.8, 
      price: '₹200', 
      priceLabel: 'per hour',
      secondaryPrice: '₹1700',
      secondaryLabel: 'per day',
      features: ['AC', 'Music System', 'GPS', 'Airbags'], 
      color: 'from-petrol-600 to-petrol-800' 
    },
  ]

  const featured = vehicles[0]
  const rest = vehicles.slice(1)
  const featuredBtn = useMagnetic(0.3)

  return (
    <section id="fleet" className="section-padding bg-stone-200/40">
      <div className="container-custom">
        <div className="text-center mb-16 reveal">
          <span className="text-petrol-600 font-semibold text-sm uppercase tracking-wider">Our Fleet</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-4">
            Choose Your <span className="text-petrol-600">Vehicle</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto">
            Modern, well-maintained dumpers, buses, Krain vans, cars, and heavy-duty trucks.
          </p>
        </div>

        {/* Featured BharatBenz Dumper Card */}
        <div className="reveal mb-10" data-skew>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-petrol-900/20 group conic-border">
            <div className="grid md:grid-cols-2">
              <div className="relative h-72 md:h-[420px] overflow-hidden">
                <img src={featured.image} alt={featured.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.4s]" />
                <div className={`absolute inset-0 bg-gradient-to-r ${featured.color} opacity-40`}></div>
                <span className="absolute top-4 left-4 bg-terra-500 text-ivory-100 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                  ⭐ FEATURED
                </span>
              </div>

              <div className="bg-gradient-to-br from-petrol-700 to-petrol-900 p-8 md:p-10 flex flex-col justify-center text-ivory-100">
                <h3 className="text-3xl md:text-4xl font-extrabold mb-3 text-ivory-100">{featured.name}</h3>
                <p className="text-ivory-200/80 mb-6">
                  The ultimate heavy-duty BharatBenz Dumper. Perfect for transporting heavy loads, sand, gravels, and construction materials. Built for extreme conditions and maximum performance.
                </p>
                
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="glass rounded-lg p-3 text-center">
                    <Users className="w-5 h-5 text-terra-400 mx-auto mb-1" />
                    <p className="text-xs text-ivory-200/80">{featured.capacity}</p>
                  </div>
                  <div className="glass rounded-lg p-3 text-center">
                    <Luggage className="w-5 h-5 text-terra-400 mx-auto mb-1" />
                    <p className="text-xs text-ivory-200/80">{featured.luggage}</p>
                  </div>
                  <div className="glass rounded-lg p-3 text-center">
                    <Fuel className="w-5 h-5 text-terra-400 mx-auto mb-1" />
                    <p className="text-xs text-ivory-200/80">{featured.fuel}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {featured.features.map((f, j) => (
                    <span key={j} className="text-xs bg-ivory-100/10 border border-ivory-100/20 px-3 py-1 rounded-full text-ivory-100">{f}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-ivory-100/15">
                  <div>
                    <p className="text-2xl font-bold text-terra-400">{featured.price}</p>
                    <p className="text-xs text-ivory-200/60">{featured.priceLabel}</p>
                  </div>
                  <button ref={featuredBtn} onClick={onBookNow} className="btn-accent text-sm group/btn">
                    Book Now
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rest of the vehicles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((v, i) => <FleetCard key={i} v={v} i={i} onBookNow={onBookNow} />)}
        </div>
      </div>
    </section>
  )
}

export default Fleet