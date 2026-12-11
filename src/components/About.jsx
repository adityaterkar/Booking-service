import { Award, Users, Truck, MapPin } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users,  value: '10,000+', label: 'Happy Customers' },
    { icon: Truck,  value: '150+',    label: 'Vehicles' },
    { icon: MapPin, value: '50+',     label: 'Cities Covered' },
    { icon: Award,  value: '15+',     label: 'Years Experience' },
  ]

  return (
    <section id="about" className="section-padding bg-ivory-100">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative reveal-left">
            <img src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80"
              alt="About us"
              className="rounded-2xl shadow-2xl shadow-petrol-900/20 w-full h-96 object-cover hover:scale-[1.02] transition-transform duration-700" />
            <div className="absolute -bottom-6 -right-6 bg-terra-500 text-ivory-100 rounded-2xl p-6 shadow-xl hidden sm:block animate-float">
              <p className="text-4xl font-extrabold">15+</p>
              <p className="text-sm">Years of Trust</p>
            </div>
          </div>

          <div className="reveal-right">
            <span className="text-petrol-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-6">
              Your Trusted <span className="text-petrol-600">Transport Partner</span>
            </h2>
            <p className="text-charcoal-500 mb-4 leading-relaxed">
              With over 15 years of experience, TransitPro has become a trusted name for
              reliable bus booking, Tata Haiwa cargo transport, and heavy-duty vehicle rentals
              across Maharashtra.
            </p>
            <p className="text-charcoal-500 mb-8 leading-relaxed">
              We specialize in operating top-quality Tata Haiwa trucks, Krain vans, dumpers,
              and passenger buses. Safety, punctuality, and customer satisfaction are our
              foundation.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i}
                  className="bg-stone-200/60 rounded-xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group border border-stone-300"
                  style={{ transitionDelay: `${i * 80}ms` }}>
                  <stat.icon className="w-8 h-8 text-petrol-600 mb-2 group-hover:rotate-12 transition-transform duration-500" />
                  <p className="text-2xl font-bold text-charcoal-700">{stat.value}</p>
                  <p className="text-sm text-charcoal-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About