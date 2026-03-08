import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { aiImg } from '../../App';

export const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-navy via-slate to-navy overflow-hidden flex items-center justify-center py-5 px-4 md:py-10">
      {/* Animated Glow Orbs */}
      <div className="absolute w-96 h-96 bg-gradient-radial from-blue-primary/20 to-transparent rounded-full -top-48 -right-48 animate-float pointer-events-none"></div>
      <div className="absolute w-72 h-72 bg-gradient-radial from-gold/15 to-transparent rounded-full -bottom-32 -left-32 animate-floatReverse pointer-events-none"></div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5" style={{backgroundImage: 'linear-gradient(rgba(255,208,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,208,0,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px'}}></div>

      {/* Content */}
      <div className="container-fluid grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8 justify-start"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/15 border border-gold/40 rounded-full text-xs font-semibold text-gold font-sans w-fit">
            ✨ New arrivals every week
          </div>

          {/* Headline */}
          <h1 className="font-syne text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-white -tracking-wide">
            Shop <span className="bg-gradient-to-r from-blue-primary to-gold bg-clip-text text-transparent">Premium</span> Essentials
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-sans max-w-lg">
            Discover 10,000+ curated products across 14 categories. From household essentials to cutting-edge electronics—everything you need, in one place.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 sm:gap-5">
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-50 font-medium">✓ Free shipping over $50</div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-50 font-medium">✓ 30-day guarantee</div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-50 font-medium">✓ Secure checkout</div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 sm:gap-4 pt-2">
            <Link 
              to='/shop'
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-syne font-semibold bg-gradient-to-r from-gold to-orange-400 text-navy rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              🛍️ Shop Now
            </Link>
            <a 
              href='#categories'
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-syne font-semibold bg-white/15 text-white border-2 border-gold/40 rounded-lg hover:border-gold/60 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              📂 Browse Categories
            </a>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6 justify-center"
        >
          {/* Glass Morphism Card */}
          <div className="relative w-full bg-white/8 backdrop-blur-xl border border-gold/20 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-gold/10 group">
            <img
              src={aiImg('retail products showcase electronic gadgets smartphone laptop watch headphones modern store', 1200, 600)}
              alt='BLUEROCK Premium Products'
              className="w-full h-80 sm:h-96 md:h-96 object-cover bg-blue-primary/8"
              loading='lazy'
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=450&fit=crop';
              }}
            />
            
            {/* Floating Stat Chips */}
            <div className="absolute bottom-5 left-5 bg-blue-primary/95 backdrop-blur-xl px-4 py-3 rounded-xl text-xs font-bold text-gold border border-gold/30 shadow-lg">
              📦 10K+ Products
            </div>
            <div className="absolute bottom-5 right-5 bg-blue-primary/95 backdrop-blur-xl px-4 py-3 rounded-xl text-xs font-bold text-gold border border-gold/30 shadow-lg">
              ⭐ 4.9/5 Rating
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
