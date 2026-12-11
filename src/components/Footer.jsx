import { Bus, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/aditya_terkar_2025?jplx=MWY1MmV1anhkZm40cQ==',
  facebook:  'https://www.facebook.com/share/199F9LNhg1/',
}

const Footer = () => {
  const links = {
    Company:  ['About Us', 'Careers', 'Blog', 'Press'],
    Services: ['Bus Booking', 'Tata Haiwa Cargo', 'Krain Delivery', 'Dumper Rental'],
    Support:  ['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact Us'],
  }

  return (
    <footer className="bg-petrol-700 text-ivory-200 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-terra-500/10 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-petrol-400/15 blur-3xl"></div>

      <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4 group">
              <div className="bg-terra-500 p-2 rounded-lg group-hover:rotate-[360deg] transition-transform duration-700">
                <Bus className="w-6 h-6 text-ivory-100" />
              </div>
              <span className="text-xl font-bold text-ivory-100">
                Transit<span className="text-terra-400">Pro</span>
              </span>
            </a>
            <p className="text-sm text-ivory-200/70 mb-6 leading-relaxed max-w-sm">
              Your trusted partner for reliable bus booking, Tata Haiwa cargo transport, and
              heavy-duty vehicle rentals. Serving customers for over 15 years.
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:9270425062" className="flex items-center gap-2 hover:text-terra-300 transition-colors">
                <Phone className="w-4 h-4 text-terra-400" />
                <span className="font-semibold">9270425062</span>
              </a>
              <a href="mailto:aditterkar2009@gmail.com" className="flex items-center gap-2 hover:text-terra-300 transition-colors">
                <Mail className="w-4 h-4 text-terra-400" />
                <span className="font-semibold">aditterkar2009@gmail.com</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-terra-400" />
                <span>Sus, Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-ivory-100 font-bold mb-4">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-ivory-200/70 hover:text-terra-300 hover:translate-x-1 inline-block transition-all">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-petrol-600 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-ivory-200/60">
            © {new Date().getFullYear()} TransitPro. All rights reserved.
          </p>

          <div className="flex gap-3">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 hover:scale-110 hover:rotate-12 flex items-center justify-center transition-all duration-500 shadow-lg shadow-pink-500/30">
              <Instagram className="w-5 h-5 text-white" />
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-[#1877F2] hover:scale-110 hover:rotate-12 flex items-center justify-center transition-all duration-500 shadow-lg shadow-blue-500/30">
              <Facebook className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer