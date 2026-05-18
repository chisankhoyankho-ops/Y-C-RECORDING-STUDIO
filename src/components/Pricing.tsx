import { motion } from 'motion/react';
import { Check, ArrowRight, Zap } from 'lucide-react';

interface PricingProps {
  t: any;
}

export default function Pricing({ t }: PricingProps) {
  return (
    <section id="pricing" className="py-24 relative bg-[#0a0a0a]">
      {/* Decorative Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4">Investment</h2>
          <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter">{t.title}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.plans.map((plan: any, i: number) => {
            const isPopular = i === 1; // Highlighting the second one (Collaboration) as Popular
            return (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-8 rounded-[2.5rem] border transition-all duration-500 overflow-hidden group ${
                  isPopular 
                    ? 'bg-gradient-to-br from-purple-900/40 to-blue-900/40 border-purple-500/50 scale-105 z-10 shadow-2xl shadow-purple-500/20' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {isPopular && (
                  <div className="absolute top-6 right-6">
                    <div className="bg-purple-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
                      <Zap className="w-3 h-3 fill-current" />
                      {t.popular}
                    </div>
                  </div>
                )}

                <div className="mb-8">
                  <h4 className="text-xl font-bold mb-2 tracking-tight">{plan.title}</h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-bold text-gray-400 uppercase">{t.currency}</span>
                    <span className="text-5xl font-black italic">{plan.price}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature: string, j: number) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className={`p-1 rounded-full ${isPopular ? 'bg-purple-500' : 'bg-white/10'}`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm text-gray-300 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <motion.a
                  href="#booking"
                  whileHover={{ x: 5 }}
                  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                    isPopular 
                      ? 'bg-white text-black hover:bg-gray-100' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Book This
                  <ArrowRight className="w-4 h-4" />
                </motion.a>

                {/* Subtle Background Glow */}
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Note about Producer Training/Lessons being in a separate row if we want, but grid handles it */}
        {/* Actually, let's keep it simple with the grid. The user provided 5 plans, so 3+2 or just all in one grid. */}
      </div>
    </section>
  );
}
