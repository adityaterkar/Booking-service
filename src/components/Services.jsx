import { Users, Briefcase, Truck, Package, Heart, GraduationCap } from 'lucide-react'
import { useTilt } from '../hooks/useTilt'

const TiltCard = ({ service, i }) => {
  const ref = useTilt(8)
  return (
    <div
      ref={ref}
      className="reveal card-3d bg-stone-200/60 rounded-2xl p-8 shadow-md hover:shadow-2xl shadow-petrol-900/5 border border-stone-300 group conic-border"
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      <div className="w-14 h-14 bg-petrol-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-petrol-600 group-hover:rotate-12 transition-all duration-500">
        <service.icon className="w-7 h-7 text-petrol-600 group-hover:text-ivory-100 transition-colors" />
      </div>
      <h3 className="text-xl font-bold text-charcoal-700 mb-2">{service.title}</h3>
      <p className="text-charcoal-500 leading-relaxed">{service.desc}</p>
    </div>
  )
}

const Services = () => {
  const services = [
    { icon: Users,         title: 'Passenger Bus Service', desc: 'Comfortable seating for group travel, tours, and events. From 20 to 60 seats available.' },
    { icon: Briefcase,     title: 'Corporate Transport',   desc: 'Reliable daily employee transportation with GPS tracking and professional drivers.' },
    { icon: Truck,         title: 'Tata Haiwa Cargo',      desc: 'Heavy-duty Tata Haiwa trucks for large shipments across city and intercity routes.' },
    { icon: Package,       title: 'Krain Delivery',        desc: 'Fast and secure parcel delivery service with real-time tracking updates.' },
    { icon: Heart,         title: 'Wedding & Events',      desc: 'Special event transportation with decorated vehicles and premium service.' },
    { icon: GraduationCap, title: 'School Trips',          desc: 'Safe and supervised student transportation with certified drivers and attendants.' },
  ]

  return (
    <section id="services" className="section-padding bg-ivory-100">
      <div className="container-custom">
        <div className="text-center mb-16 reveal">
          <span className="text-petrol-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-4">
            What We <span className="text-petrol-600">Offer</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto">
            From passenger transport to Tata Haiwa cargo delivery, we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => <TiltCard key={i} service={s} i={i} />)}
        </div>
      </div>
    </section>
  )
}

export default Services