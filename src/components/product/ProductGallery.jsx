import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const ProductGallery = ({ images }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className='space-y-4'>
      <motion.div
        key={selected}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='aspect-square bg-gray-100 rounded-lg overflow-hidden'
      >
        <img
          src={images[selected]}
          alt='Product'
          loading="lazy"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'; }}
          className='w-full h-full object-cover'
        />
      </motion.div>
      <div className='flex gap-2'>
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(idx)}
            className={`w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
              idx === selected ? 'border-blue-600' : 'border-gray-300'
            }`}
          >
            <img src={img} alt='Thumbnail' loading="lazy" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop'; }} className='w-full h-full object-cover' />
          </button>
        ))}
      </div>
    </div>
  );
};
