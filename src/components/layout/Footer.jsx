import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const BrandSection = () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-2">
        <img 
          src='/logo.svg' 
          alt='BLUEROCK' 
          className="w-10 h-10"
        />
        <div className="text-xl font-syne font-black bg-gradient-to-r from-gold to-orange-400 bg-clip-text text-transparent">
          RETAIL
        </div>
      </div>
      <p className="text-sm text-gray-300">
        Your trusted one-stop shop for everything you need. Premium quality, unbeatable prices, exceptional service.
      </p>
      <div className="text-xs text-gray-400">
        📧 <a href='mailto:bluerockretailllc@gmail.com' className="text-gold hover:opacity-80 transition-opacity no-underline">contact@bluerock.com</a>
      </div>
      <div className="text-xs text-gray-400">
        📞 <a href='tel:+12896241291' className="text-gold hover:opacity-80 transition-opacity no-underline">+1 289-624-1291</a>
      </div>
      <div className="flex gap-3 mt-4">
        {[
          { icon: '📘', label: 'Facebook' },
          { icon: '𝕏', label: 'Twitter' },
          { icon: '📷', label: 'Instagram' }
        ].map((social) => (
          <a
            key={social.label}
            href='#'
            onClick={(e) => e.preventDefault()}
            className="w-9 h-9 bg-blue-primary/20 rounded-lg flex items-center justify-center text-blue-primary hover:bg-gradient-to-r hover:from-blue-primary hover:to-blue-dark hover:text-gold transition-all duration-300 no-underline text-sm"
            title={social.label}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );

  const FooterColumn = ({ title, links, isExternal = false }) => (
    <div className="flex flex-col gap-4">
      <h4 className="text-sm font-syne font-bold text-white pb-3 border-b-2 border-blue-primary border-opacity-30">
        {title}
      </h4>
      <div className="flex flex-col gap-3">
        {links.map((item) => (
          isExternal ? (
            <a
              key={item}
              href='#'
              onClick={(e) => e.preventDefault()}
              className="text-sm text-gray-300 hover:text-gold hover:pl-2 transition-all duration-300 no-underline font-sans"
            >
              {item}
            </a>
          ) : (
            <Link
              key={item}
              to={item === 'About Us' ? '/about' : '#'}
              className="text-sm text-gray-300 hover:text-gold hover:pl-2 transition-all duration-300 no-underline font-sans"
            >
              {item}
            </Link>
          )
        ))}
      </div>
    </div>
  );

  const TrustSection = () => (
    <div className="flex flex-col gap-4">
      <h4 className="text-sm font-syne font-bold text-white pb-3 border-b-2 border-blue-primary border-opacity-30">
        TRUST & SECURITY
      </h4>
      <div className="flex flex-wrap gap-3">
        {['🔒 SSL Secure', '✅ Verified', '🏆 Award Winning'].map((badge) => (
          <div
            key={badge}
            className="bg-blue-primary/15 border border-blue-primary/30 px-3 py-2 rounded-lg text-xs font-bold text-blue-primary"
          >
            {badge}
          </div>
        ))}
      </div>
      <div className="mt-5">
        <div className="text-xs text-gray-400 mb-2">Payment Methods</div>
        <div className="flex flex-wrap gap-2">
          {['💳', '🏦', '📱', '🎁'].map((method) => (
            <div
              key={method}
              className="bg-gold/10 px-3 py-2 rounded-lg text-lg"
            >
              {method}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <footer className="bg-gradient-to-b from-slate via-navy to-black">
      {/* Newsletter Section */}
      <div className="relative bg-gradient-to-r from-blue-primary via-blue-dark to-navy overflow-hidden py-16 px-4">
        {/* Glow Orb */}
        <div className="absolute w-72 h-72 bg-gradient-radial from-gold/15 to-transparent rounded-full -top-32 -right-32 animate-float pointer-events-none"></div>
        
        <div className="container-fluid relative z-10 text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-syne font-black text-white mb-3">
            ✨ Subscribe & Save 10%
          </h3>
          <p className="text-base text-gray-300 mb-6 font-sans max-w-xl mx-auto">
            Get exclusive offers, new arrivals, and special promotions direct to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto justify-center" onSubmit={handleSubscribe}>
            <input
              type='email'
              placeholder='your@email.com'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3 rounded-full bg-white text-navy text-sm font-sans outline-none focus:ring-4 focus:ring-gold/30 transition-all duration-300"
              required
            />
            <button
              type='submit'
              className="px-8 py-3 bg-gradient-to-r from-gold to-orange-400 text-navy font-syne font-bold rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap text-sm sm:text-base"
            >
              {subscribed ? '✅ Subscribed!' : '→ Subscribe'}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-black/30 px-4 py-16 text-gray-300">
        <div className="container-fluid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-10">
          <BrandSection />
          <FooterColumn 
            title="SHOP" 
            links={['All Products', 'New Arrivals', 'Best Sellers', 'Deals & Offers', 'Categories']}
            isExternal={true}
          />
          <FooterColumn 
            title="SUPPORT" 
            links={['Contact Us', 'FAQ', 'Shipping Info', 'Returns', 'Track Order']}
          />
          <FooterColumn 
            title="COMPANY" 
            links={['About Us', 'Blog', 'Careers', 'Press', 'Sustainability']}
          />
          <TrustSection />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/50 border-t border-blue-primary/20 px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
        <p className="text-xs text-gray-500 text-center sm:text-left">
          © 2025 BLUEROCK RETAIL LLC. All Rights Reserved. | EIN: 30-1463497
        </p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs">
          <a href='#' onClick={(e) => e.preventDefault()} className="text-gray-400 hover:text-gold transition-colors duration-300 no-underline">
            Privacy Policy
          </a>
          <a href='#' onClick={(e) => e.preventDefault()} className="text-gray-400 hover:text-gold transition-colors duration-300 no-underline">
            Terms of Service
          </a>
          <a href='#' onClick={(e) => e.preventDefault()} className="text-gray-400 hover:text-gold transition-colors duration-300 no-underline">
            Cookie Settings
          </a>
        </div>
      </div>
    </footer>
  );
};
