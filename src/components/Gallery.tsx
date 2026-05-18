import { motion } from 'motion/react';
import { Camera, ZoomIn } from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1559715745-e1b33a271cf8?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1514320298324-204bb847525f?auto=format&fit=crop&q=80&w=800"
];

export default function Gallery() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4">Atmosphere</h2>
          <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter">THE STUDIO VIBE</h3>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group rounded-[2rem] overflow-hidden cursor-pointer"
            >
              <img 
                src={src} 
                alt="Studio Gallery" 
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <div className="p-4 bg-white/20 backdrop-blur-md rounded-full border border-white/20">
                   <ZoomIn className="w-6 h-6 text-white" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
