import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice, calculateDiscount } from '../../utils/formatPrice';
import { UIContext } from '../../context/UIContext';
import { useContext } from 'react';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useContext(UIContext);
  const inWishlist = isInWishlist(product.id);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setCartAdded(true);
    showToast('Added to cart!');
    setTimeout(() => setCartAdded(false), 2000);
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      showToast('Removed from wishlist');
    } else {
      addToWishlist(product);
      showToast('Added to wishlist!');
    }
  };

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`bg-white/80 backdrop-blur-lg rounded-2xl border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
        isHovered 
          ? 'border-blue-primary shadow-2xl shadow-blue-primary/20' 
          : 'border-blue-primary/15 shadow-lg shadow-black/8'
      }`}
    >
      {/* Image Section */}
      <div className="relative w-full h-56 bg-gray-50 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse"></div>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          } ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        
        {/* New Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-primary to-blue-dark text-gold px-3 py-1.5 rounded-lg text-xs font-syne font-bold animate-pulse">
          ✨ NEW
        </div>

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-syne font-bold shadow-lg shadow-red-500/30">
            Save {discount}%
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute bottom-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 text-xl shadow-lg backdrop-blur-sm ${
            inWishlist 
              ? 'bg-red-500/15 hover:bg-red-500/25' 
              : 'bg-white/90 hover:bg-white'
          } hover:scale-125`}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {inWishlist ? '❤️' : '🤍'}
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center text-sm font-bold text-white font-syne">
            Out of Stock
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        <div className="text-xs font-syne font-bold text-blue-primary uppercase tracking-wider mb-1">
          BLUEROCK
        </div>
        
        <Link to={`/product/${product.id}`} className="no-underline hover:text-blue-primary transition-colors">
          <h3 className="text-sm font-semibold text-navy mb-2 line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-xs mb-3">
          <span className="text-gold text-base">★</span>
          <span className="font-bold text-navy">{product.rating}</span>
          <span className="text-gray-400 text-xs">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-syne font-bold text-blue-primary">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-2.5 px-3 rounded-lg text-xs font-syne font-bold transition-all duration-300 ${
            cartAdded
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'
              : 'bg-gradient-to-r from-blue-primary to-blue-dark text-white shadow-lg shadow-blue-primary/30 hover:shadow-xl hover:-translate-y-0.5'
          } ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {cartAdded ? '✅ Added!' : '🛒 Add to Cart'}
        </button>
      </div>
    </motion.div>
  );
};
