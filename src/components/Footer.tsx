import { motion } from 'motion/react';
import { Music2, Instagram, Facebook, Youtube, Heart } from 'lucide-react';
import { Language } from '../translations';

interface FooterProps {
  t: any;
  lang: Language;
}

export default function Footer({ t, lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 overflow-hidden relative">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6 group">
              <Music2 className="w-8 h-8 text-purple-500 group-hover:text-blue-400 transition-colors" />
              <span className="text-xl font-bold tracking-tighter uppercase italic">
                Y-C <span className="text-purple-500">Recording</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              {t.about.mission}
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">{t.nav.about}</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">{t.nav.services}</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">{t.nav.pricing}</a></li>
              <li><a href="#music" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">{t.nav.portfolio}</a></li>
            </ul>
          </div>

          {/* Services Quick View */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Services</h4>
            <ul className="space-y-4">
              {t.services.list.slice(0, 4).map((service: any) => (
                <li key={service.id}>
                  <a href="#services" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Newsletter */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Stay Tuned</h4>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">{t.contact.location}</p>
              <form className="relative mt-6" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-purple-500 focus:outline-none transition-colors"
                />
                <button className="absolute right-2 top-1.5 h-7 w-7 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Music2 className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
            © {currentYear} Y-C Recording Home Studio. Built for Lilongwe's Finest.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500 font-bold uppercase tracking-widest">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> in Malawi
          </div>
        </div>
      </div>
    </footer>
  );
}
