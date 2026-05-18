import { motion } from 'motion/react';
import { Users, Music, Headphones, Award } from 'lucide-react';

interface AboutProps {
  t: any;
}

export default function About({ t }: AboutProps) {
  const stats = [
    { label: t.stats.artists, value: '250+', icon: <Users className="w-5 h-5 text-purple-400" /> },
    { label: t.stats.songs, value: '500+', icon: <Music className="w-5 h-5 text-blue-400" /> },
    { label: t.stats.clients, value: '180+', icon: <Headphones className="w-5 h-5 text-orange-400" /> },
    { label: t.stats.experience, value: '5+', icon: <Award className="w-5 h-5 text-gold-400" /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0a0a10]">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left: Interactive Visual */}
        <div className="relative group">
          <div className="relative z-10 aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1000" 
              alt="Studio Life" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Glass Card Overlay */}
            <div className="absolute bottom-8 right-8 left-8 p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
               <p className="text-sm font-medium italic opacity-80 leading-relaxed">
                 "{t.mission}"
               </p>
            </div>
          </div>
          
          {/* Decorative Layers */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-purple-500/50 rounded-tl-3xl" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-blue-500/50 rounded-br-3xl" />
        </div>

        {/* Right: Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4">{t.title}</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-8 italic tracking-tight">
              WE DON'T JUST RECORD. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-blue-400">
                WE CREATE LEGENDS.
              </span>
            </h3>
            
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              {t.mission}
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed italic">
              {t.passion}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all group"
                >
                  <div className="mb-4">{stat.icon}</div>
                  <div className="text-3xl font-black mb-1 group-hover:text-purple-400 transition-colors">{stat.value}</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
