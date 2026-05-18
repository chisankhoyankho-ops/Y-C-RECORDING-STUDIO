import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Music, Disc, Mic2, Heart, Zap } from 'lucide-react';
import Equalizer from './Equalizer';

interface ShowcaseProps {
  t: any;
}

export default function Showcase({ t }: ShowcaseProps) {
  const [activeTab, setActiveTab] = useState('All');
  const [playingId, setPlayingId] = useState<number | null>(null);

  const demos = [
    { id: 1, title: 'Summer Afro Jam', artist: 'Gift M.', category: 'Afrobeat', duration: '2:45' },
    { id: 2, title: 'Healing Soul', artist: 'Grace L.', category: 'Gospel', duration: '3:12' },
    { id: 3, title: 'Lilongwe Nights', artist: 'Trap Lord', category: 'Trap', duration: '2:58' },
    { id: 4, title: 'Broken Silence', artist: 'Emotional Boy', category: 'Emotional', duration: '4:15' },
    { id: 5, title: 'Mountain Echo', artist: 'Acoustic Solo', category: 'Acoustic', duration: '2:30' },
    { id: 6, title: 'City Lights', artist: 'Pro DJ', category: 'Afrobeat', duration: '3:05' },
  ];

  const filteredDemos = activeTab === 'All' || activeTab === 'Zonse' 
    ? demos 
    : demos.filter(d => d.category === activeTab || t.categories[demos.findIndex(x => x.category === d.category)] === activeTab);

  return (
    <section id="music" className="py-24 relative overflow-hidden bg-[#050510]">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-sm font-bold tracking-[0.3em] text-blue-400 uppercase mb-4">Portfolio</h2>
            <h3 className="text-5xl md:text-6xl font-black italic tracking-tighter">{t.title}</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.categories.map((cat: string) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {demos.filter(d => activeTab === 'All' || activeTab === 'Zonse' || d.category === activeTab).map((demo, i) => (
              <motion.div
                key={demo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all duration-500"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-blue-900/40 to-purple-900/40 flex items-center justify-center group">
                  <Disc className={`w-32 h-32 text-white/5 group-hover:scale-110 transition-transform duration-700 ${playingId === demo.id ? 'animate-spin-slow' : ''}`} />
                  
                  {/* Floating Elements on Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={() => setPlayingId(playingId === demo.id ? null : demo.id)}
                      className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform"
                    >
                      {playingId === demo.id ? <Pause /> : <Play />}
                    </button>
                  </div>

                  {/* Equalizer overlay when playing */}
                  {playingId === demo.id && (
                    <div className="absolute bottom-6 left-6 right-6">
                      <Equalizer count={24} className="h-10" />
                    </div>
                  )}

                  {/* Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest uppercase">
                    {demo.category}
                  </div>
                </div>

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold mb-1 group-hover:text-blue-400 transition-colors tracking-tight">{demo.title}</h4>
                    <p className="text-gray-400 text-sm font-medium">{demo.artist}</p>
                  </div>
                  <div className="text-[10px] font-bold text-gray-500">{demo.duration}</div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-4 h-4 cursor-pointer hover:fill-red-500 hover:text-red-500 transition-colors" />
                    <Mic2 className="w-4 h-4" />
                    <Zap className="w-4 h-4" />
                  </div>
                  <button 
                     onClick={() => setPlayingId(playingId === demo.id ? null : demo.id)}
                     className="text-xs font-bold uppercase tracking-widest text-blue-400"
                   >
                    {playingId === demo.id ? t.pause : t.play}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
