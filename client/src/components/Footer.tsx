import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, CreditCard, Bitcoin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#121212] text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-primary">CHILA</h2>
            <p className="text-gray-400 font-light leading-relaxed">
              Auténtica cocina china con alma oriental y un toque de oro. Una experiencia gastronómica inolvidable en el corazón de Valencia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-secondary">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-secondary">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-secondary">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-white">Enlaces Rápidos</h3>
            <ul className="space-y-4 text-gray-400">
              <li><button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth'})} className="hover:text-primary transition-colors">Inicio</button></li>
              <li><button onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth'})} className="hover:text-primary transition-colors">Menú</button></li>
              <li><button onClick={() => document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth'})} className="hover:text-primary transition-colors">Reservaciones</button></li>
              <li><button onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth'})} className="hover:text-primary transition-colors">Galería</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-white">Contacto</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <span>Gran Via de les Germanies, 12<br/>46004 València, España</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a href="tel:04163584675" className="hover:text-white transition-colors">04163584675</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <a href="mailto:Barturant@mail.com" className="hover:text-white transition-colors">Barturant@mail.com</a>
              </li>
              <li className="flex gap-3 items-start">
                <Clock className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <div>
                  <p>Mar - Dom: 13:00 - 16:00</p>
                  <p>Mar - Dom: 20:00 - 23:30</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="h-64 rounded-lg overflow-hidden bg-white/10 relative">
            {/* Placeholder for map since we can't easily embed real google maps without API key or massive iframe string which might break limits */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3079.957613768466!2d-0.376288!3d39.466667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6048b6b1b1b1b1%3A0x1b1b1b1b1b1b1b1b!2sGran%20Via%20de%20les%20Germanies%2C%2012%2C%2046004%20Val%C3%A8ncia!5e0!3m2!1sen!2ses!4v1620000000000!5m2!1sen!2ses" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy"
               className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
             ></iframe>
             <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs rounded text-white pointer-events-none">
                Gran Via de les Germanies, 12
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Restaurante Chila. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-4 text-gray-400">
            <span className="text-sm">Aceptamos:</span>
            <div className="flex gap-2">
              <CreditCard className="w-5 h-5 text-white" />
              <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center text-[8px] font-bold text-white italic">
                PAY
              </div>
              <Bitcoin className="w-5 h-5 text-secondary" />
              <div className="w-8 h-5 bg-orange-500 rounded flex items-center justify-center text-[6px] font-bold text-white">
                MC
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
