import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Send } from 'lucide-react';

interface ContactProps {
  t: any;
}

export default function Contact({ t }: ContactProps) {
  const socials = [
    { icon: <Instagram />, href: "#", color: "hover:text-pink-500", label: "Instagram" },
    { icon: <Facebook />, href: "#", color: "hover:text-blue-500", label: "Facebook" },
    { icon: <Youtube />, href: "#", color: "hover:text-red-500", label: "YouTube" },
    { icon: <Send className="rotate-45" />, href: "#", color: "hover:text-blue-400", label: "TikTok" },
  ];

  const info = [
    { icon: <Phone className="w-5 h-5" />, label: "WhatsApp / Call", value: "+265 XXX XXX XXX" },
    { icon: <Mail className="w-5 h-5" />, label: "Email", value: "info@ycrecording.com" },
    { icon: <MapPin className="w-5 h-5" />, label: t.location, value: "Lilongwe, Malawi" },
  ];

  return (
    <section id="contact" className="py-24 relative bg-black">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4">{t.title}</h2>
          <h3 className="text-5xl font-black italic tracking-tighter mb-12">GET IN TOUCH</h3>
          
          <div className="space-y-8 mb-12">
            {info.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-6"
              >
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-purple-400">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-xl font-bold tracking-tight">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-4">
            {socials.map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ y: -5, scale: 1.1 }}
                className={`p-4 bg-white/5 border border-white/10 rounded-2xl transition-all ${social.color}`}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Map Placeholder / Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/20 group"
        >
          {/* Mock Map Visual */}
          <div className="absolute inset-0 bg-[#0f0f0f]">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
               <div className="relative">
                  <div className="w-12 h-12 bg-purple-500 rounded-full animate-ping opacity-20" />
                  <div className="absolute top-0 left-0 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-white/80">
                     Area 23 Gologota
                  </div>
               </div>
            </div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-8 left-8 right-8 text-center">
             <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{t.open}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
