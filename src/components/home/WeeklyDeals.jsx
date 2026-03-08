import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../../data/products';
import { ProductGrid } from '../product/ProductGrid';

export const WeeklyDeals = () => {
  const deals = products.filter((p) => p.originalPrice && p.price < p.originalPrice).slice(0, 12);

  return (
    <section className='py-12 px-4'>
      <div className='rounded-lg p-12 mb-8 overflow-hidden relative bg-cover bg-center' style={{backgroundImage: 'linear-gradient(rgba(220, 38, 38, 0.7), rgba(239, 68, 68, 0.7)), url(https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=400&fit=crop)'}}>
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: 'spring' }}
          className='relative z-10'
        >
          <h2 className='text-4xl font-syne font-bold mb-2 text-white'>🔥 Weekly Best Sellers</h2>
          <p className='text-red-100 text-lg font-sans'>Limited-time deals on trending products</p>
        </motion.div>
      </div>
      <ProductGrid products={deals} />
    </section>
  );
};
