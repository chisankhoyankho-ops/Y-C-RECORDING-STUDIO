/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language } from './translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Showcase from './components/Showcase';
import Testimonials from './components/Testimonials';
import WhyUs from './components/WhyUs';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ny' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-purple-500/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-[40%] left-[30%] w-[20%] h-[20%] bg-gold-900/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10">
        <Navbar lang={lang} toggleLang={toggleLang} t={t.nav} />
        
        <main>
          <Hero t={t.hero} lang={lang} />
          <About t={t.about} />
          <Services t={t.services} />
          <Pricing t={t.pricing} />
          <Showcase t={t.showcase} />
          <WhyUs t={t.why} />
          <Testimonials t={t.testimonials} />
          <Gallery />
          <Booking t={t.booking} />
          <FAQ t={t.faq} />
          <Contact t={t.contact} />
        </main>

        <Footer t={{...t, nav: t.nav}} lang={lang} />
      </div>
      
      {/* Scroll to Top Button */}
      <button 
        id="scroll-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-3 rounded-full bg-purple-600/20 border border-purple-500/30 backdrop-blur-md hover:bg-purple-600 transition-all duration-300 z-50 group shadow-lg shadow-purple-500/20"
      >
        <svg 
          className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}

