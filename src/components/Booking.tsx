import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Send, CheckCircle2 } from 'lucide-react';

interface BookingProps {
  t: any;
}

export default function Booking({ t }: BookingProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
      {/* Decorative Atmosphere */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Info & WhatsApp */}
        <div>
          <h2 className="text-sm font-bold tracking-[0.3em] text-purple-400 uppercase mb-4">Reservation</h2>
          <h3 className="text-5xl font-black italic tracking-tighter mb-8">{t.title}</h3>
          
          <p className="text-gray-400 text-lg mb-10 max-w-md leading-relaxed">
            Ready to make your mark? Fill out the form or jump straight to WhatsApp for the fastest booking experience.
          </p>

          <motion.a
            href="https://wa.me/265XXXXXXXXX"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-between p-6 bg-green-600 rounded-[2rem] group transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-1">Instant Response</p>
                <p className="text-xl font-black">{t.whatsapp}</p>
              </div>
            </div>
            <div className="p-2 bg-white/20 rounded-full group-hover:translate-x-2 transition-transform">
              <Send className="w-6 h-6 rotate-45" />
            </div>
          </motion.a>
        </div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-12 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-purple-500/10 overflow-hidden"
        >
          {isSubmitted ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h4 className="text-2xl font-bold mb-2">{t.success}</h4>
              <p className="text-gray-400">Our team will call you shortly.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{t.fields.name}</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-purple-500 focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{t.fields.artist}</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-purple-500 focus:outline-none transition-colors" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{t.fields.phone}</label>
                <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-purple-500 focus:outline-none transition-colors" />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{t.fields.service}</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-purple-500 focus:outline-none transition-colors appearance-none">
                  <option className="bg-black">Recording Session</option>
                  <option className="bg-black">Mixing & Mastering</option>
                  <option className="bg-black">Production Lessons</option>
                  <option className="bg-black">Beat Production</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{t.fields.date}</label>
                  <input required type="date" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-purple-500 focus:outline-none transition-colors" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{t.fields.message}</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-purple-500 focus:outline-none transition-colors resize-none" />
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-black uppercase tracking-[0.2em] shadow-lg shadow-purple-500/25 hover:shadow-purple-500/50 hover:-translate-y-1 transition-all"
              >
                {t.fields.submit}
              </button>
            </form>
          )}

          {/* Background Highlight */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
