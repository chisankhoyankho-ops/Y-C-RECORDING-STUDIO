import { motion } from 'motion/react';
import { ShieldCheck, Music2, Smile, Zap, Users, Star } from 'lucide-react';

interface WhyUsProps {
  t: any;
}

const iconMap: any = {
  0: <ShieldCheck className="w-5 h-5" />,
  1: <Music2 className="w-5 h-5" />,
  2: <Smile className="w-5 h-5" />,
  3: <Zap className="w-5 h-5" />,
  4: <Users className="w-5 h-5" />,
  5: <Star className="w-5 h-5" />,
};

export default function WhyUs({ t }: WhyUsProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4">Excellence</h2>
          <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter">{t.title}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.points.map((point: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.08] transition-all duration-500"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                  {iconMap[i]}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight group-hover:text-purple-400 transition-colors">{point.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{point.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
