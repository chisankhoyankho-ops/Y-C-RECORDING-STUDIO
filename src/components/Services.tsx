import { motion } from 'motion/react';
import { 
  AudioLines, 
  Settings, 
  PenTool, 
  Users, 
  Laptop, 
  Music, 
  Camera, 
  Palette,
  ArrowRight
} from 'lucide-react';

interface ServicesProps {
  t: any;
}

const iconMap: any = {
  recording: <AudioLines />,
  mixing: <Settings />,
  writing: <PenTool />,
  vocal: <Users />,
  lessons: <Laptop />,
  beats: <Music />,
  branding: <Camera />,
  art: <Palette />,
};

export default function Services({ t }: ServicesProps) {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4"
          >
            {t.subtitle}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black italic tracking-tighter"
          >
            {t.title}
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.list.map((service: any, i: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative"
            >
              {/* Card Container */}
              <div className="h-full p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.08] transition-all duration-500 relative overflow-hidden flex flex-col">
                {/* Glow Backdrop */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-purple-500/0 group-hover:bg-purple-500/10 blur-3xl rounded-full transition-all duration-500" />
                
                {/* Icon */}
                <div className="mb-6 p-3 w-fit rounded-2xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                  {iconMap[service.id]}
                </div>

                <h4 className="text-xl font-bold mb-3 tracking-tight group-hover:translate-x-1 transition-transform">{service.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {service.desc}
                </p>

                <a 
                  href="#booking"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-400 group-hover:text-white transition-colors"
                >
                  {t.bookNow}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
