import React from 'react';
import { motion } from 'motion/react';
import { Play, MessageCircle, Mic2, Star, ShieldCheck, Zap, Clock } from 'lucide-react';
import Equalizer from './Equalizer';

interface HeroProps {
  t: any;
  lang: string;
}

export default function Hero({ t, lang }: HeroProps) {
  const badges = [
    { icon: <Zap className="w-4 h-4" />, text: t.badges.sound },
    { icon: <Clock className="w-4 h-4" />, text: t.badges.delivery },
    { icon: <ShieldCheck className="w-4 h-4" />, text: t.badges.price },
    { icon: <Star className="w-4 h-4" />, text: t.badges.beginner },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Cinematic Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-[#050505]/80 to-[#050505] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2000" 
          alt="Studio Background" 
          className="w-full h-full object-cover opacity-40 scale-105"
        />
        {/* Floating Particles/Glows */}
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-[10px] font-bold tracking-[0.2em] text-purple-400 uppercase">
              Lilongwe's Premium Studio
            </span>
            <Equalizer count={6} className="h-4" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase italic italic-small:not-italic">
            {t.headline}
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
            {t.subheadline}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black rounded-full font-bold flex items-center gap-2 hover:bg-white/90 transition-colors"
            >
              <Mic2 className="w-5 h-5" />
              {t.ctaBook}
            </motion.a>
            
            <motion.a
              href="https://wa.me/265XXXXXXXXX"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-green-600 rounded-full font-bold flex items-center gap-2 hover:bg-green-500 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {t.ctaWhatsApp}
            </motion.a>

            <motion.a
              href="#music"
              className="px-8 py-4 border border-white/20 rounded-full font-bold flex items-center gap-2 hover:bg-white/5 transition-colors"
            >
              <Play className="w-5 h-5" />
              {t.ctaHear}
            </motion.a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10">
            {badges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
                <div className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-purple-400">
                  {badge.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider leading-tight">
                  {badge.text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/20">
            <img 
              src="https://images.unsplash.com/photo-1559715745-e1b33a271cf8?auto=format&fit=crop&q=80&w=800" 
              alt="Artist in Studio" 
              className="w-full h-full object-cover"
            />
            {/* Animated Glow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent" />
          </div>
          
          {/* Floating Element - Equalizer Card */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-black/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl z-20 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <Mic2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Live Recording</p>
                <p className="text-sm font-bold">Studio B - Vocal Booth</p>
              </div>
            </div>
            <Equalizer count={24} className="h-8" />
          </motion.div>

          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
