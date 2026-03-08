import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { useContext } from 'react';
import { UIContext } from '../../context/UIContext';

export const Header = () => {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { setIsCartOpen, isMobileMenuOpen, setIsMobileMenuOpen } = useContext(UIContext);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.items.length;
  const wishlistCount = wishlist.items.length;

  const navLinks = [
    { to: '/shop', label: 'Shop All' },
    { href: '#categories', label: 'Categories' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar with announcement */}
      <div className="bg-gradient-to-r from-navy via-slate to-navy backdrop-blur-md px-4 py-1.5 text-xs font-medium">
        <div className="container-fluid flex justify-between items-center text-gray-50">
          <span className="font-semibold">✨ Welcome to BLUEROCK RETAIL LLC</span>
          <div className="hidden sm:flex gap-6 text-xs">
            <a 
              href='mailto:bluerockretailllc@gmail.com' 
              className="text-gold hover:opacity-70 transition-opacity no-underline"
            >
              📧 contact@bluerock.com
            </a>
            <a 
              href='tel:+12896241291' 
              className="text-gold hover:opacity-70 transition-opacity no-underline"
            >
              📞 +1 289-624-1291
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-white bg-opacity-75 backdrop-blur-2xl border-b border-blue-primary border-opacity-10 shadow-sm">
        <div className="container-fluid py-2">
          {/* Logo + Search + Icons Row */}
          <div className="flex items-center justify-between gap-4 mb-1.5">
            {/* Logo */}
            <Link 
              to='/' 
              className="no-underline flex items-center gap-2 flex-shrink-0 hover:scale-105 transition-transform duration-300"
            >
              <img 
                src='/logo.svg' 
                alt='BLUEROCK' 
                className="w-11 h-11"
              />
              <div className="font-syne text-xl font-black bg-gradient-to-r from-blue-primary to-blue-dark bg-clip-text text-transparent">
                <span>BLUE</span>
                <span className="text-gold">ROCK</span>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-sm hidden sm:block">
              <input
                type='text'
                placeholder='🔍 Search 10K+ products...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border-2 border-blue-primary border-opacity-20 rounded-lg text-sm font-sans transition-all duration-300 focus:border-blue-primary focus:border-opacity-100 focus:ring-4 focus:ring-blue-primary focus:ring-opacity-10 outline-none"
              />
            </div>

            {/* Icon Buttons */}
            <div className="flex items-center gap-2">
              <Link
                to='/wishlist'
                className="relative text-2xl p-2 rounded-lg hover:bg-blue-primary hover:bg-opacity-10 transition-colors duration-300"
              >
                ♥️
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-primary to-gold text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-2xl p-2 rounded-lg hover:bg-blue-primary hover:bg-opacity-10 transition-colors duration-300"
              >
                🛒
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-primary to-gold text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
              <Link
                to='/account'
                className="text-2xl p-2 rounded-lg hover:bg-blue-primary hover:bg-opacity-10 transition-colors duration-300"
              >
                👤
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-2xl p-2 rounded-lg hover:bg-blue-primary hover:bg-opacity-10 transition-colors duration-300"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-8 pt-1.5 border-t border-blue-primary border-opacity-10">
            {navLinks.map((link) => (
              <Link 
                key={link.label}
                to={link.to || '#'} 
                onClick={(e) => !link.to && e.preventDefault()}
                className="text-navy text-sm font-medium pb-1 border-b-2 border-transparent hover:text-blue-primary hover:border-blue-primary transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
