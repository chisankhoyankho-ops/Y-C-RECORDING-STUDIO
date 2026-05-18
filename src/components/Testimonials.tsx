import { motion } from 'motion/react';
import { Star, MessageSquareQuote } from 'lucide-react';

interface TestimonialsProps {
  t: any;
}

export default function Testimonials({ t }: TestimonialsProps) {
  return (
    <section className="py-24 relative overflow-hidden bg-black">
      {/* Decorative Atmosphere */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-[0.3em] text-blue-400 uppercase mb-4">Vibe Check</h2>
            <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter">{t.title}</h3>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
                {i === 1 && <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: '100%' }} 
                  transition={{ duration: 5, repeat: Infinity }} 
                  className="h-full bg-blue-500" 
                />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.list.map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-[2.5rem] bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-500 group"
            >
              <MessageSquareQuote className="absolute top-8 right-8 w-12 h-12 text-blue-500/10 group-hover:text-blue-500/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-gold-400 fill-gold-400" />
                ))}
              </div>

              <p className="text-lg font-medium italic text-gray-200 mb-8 leading-relaxed">
                "{item.text}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-[1px]">
                   <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-sm font-bold uppercase tracking-tighter">
                     {item.name[0]}
                   </div>
                </div>
                <div>
                  <p className="text-sm font-bold tracking-tight">{item.name}</p>
                  <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Artist</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
