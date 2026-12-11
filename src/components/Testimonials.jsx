import { Star, Quote } from 'lucide-react'
import { useTilt } from '../hooks/useTilt'

const ReviewCard = ({ review, i }) => {
  const ref = useTilt(6)
  return (
    <div
      ref={ref}
      className="reveal card-3d bg-stone-200/60 rounded-2xl p-6 hover:shadow-xl shadow-petrol-900/10 transition-shadow duration-500 relative border border-stone-300 conic-border"
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      <Quote className="absolute top-4 right-4 w-8 h-8 text-petrol-200" />
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-petrol-500 to-petrol-700 text-ivory-100 flex items-center justify-center font-bold">
          {review.avatar}
        </div>
        <div>
          <h4 className="font-bold text-charcoal-700">{review.name}</h4>
          <p className="text-sm text-charcoal-500">{review.role}</p>
        </div>
      </div>
      <div className="flex gap-1 mb-3">
        {Array.from({ length: review.rating }).map((_, j) => (
          <Star key={j} className="w-4 h-4 text-terra-500 fill-terra-500" />
        ))}
      </div>
      <p className="text-charcoal-600 leading-relaxed text-sm">{review.text}</p>
    </div>
  )
}

const Testimonials = () => {
  const reviews = [
    { name: 'Rohan Deshmukh',   role: 'Corporate Client, Pune',      avatar: 'RD', rating: 5, text: 'TransitPro has been our transport partner for over 3 years. Buses are always clean, on time, and the drivers are incredibly professional. Highly recommended for corporate travel.' },
    { name: 'Priya Kulkarni',   role: 'Event Planner, Mumbai',       avatar: 'PK', rating: 5, text: "Booked their premium bus for my client's wedding in Lonavala. The team was punctual, the bus was beautifully decorated, and the service was outstanding. Made the day perfect!" },
    { name: 'Amit Patil',       role: 'Logistics Manager, Pune',     avatar: 'AP', rating: 5, text: 'Used their Tata Haiwa trucks for warehouse logistics across Maharashtra. Well-maintained vehicles, punctual delivery, and transparent pricing. Truly dependable.' },
    { name: 'Sneha Joshi',      role: 'School Administrator, Pune',  avatar: 'SJ', rating: 5, text: 'We trust TransitPro for all our school trips. Certified drivers, proper safety checks, and always on schedule. Parents are very happy with the reliability.' },
    { name: 'Vikram Shinde',    role: 'Construction Lead, Pimpri',   avatar: 'VS', rating: 5, text: 'The dumpers are powerful and well-maintained. Their team handled our site logistics for months without a single issue. Excellent service throughout.' },
    { name: 'Anjali More',      role: 'Travel Agency Owner, Nashik', avatar: 'AM', rating: 5, text: 'Krain vans are reliable for our daily tour deliveries. Accurate tracking, courteous drivers, and fair pricing. Highly recommended for travel agencies.' },
  ]

  return (
    <section id="testimonials" className="section-padding bg-stone-200/40">
      <div className="container-custom">
        <div className="text-center mb-16 reveal">
          <span className="text-petrol-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-4">
            What Our <span className="text-petrol-600">Customers Say</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto">
            Real feedback from customers across Pune and Maharashtra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => <ReviewCard key={i} review={r} i={i} />)}
        </div>
      </div>
    </section>
  )
}

export default Testimonials