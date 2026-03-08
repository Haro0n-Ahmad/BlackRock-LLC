import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export const BundleOffer = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className='rounded-lg p-12 my-12 mx-4 text-center overflow-hidden relative bg-cover bg-center'
      style={{backgroundImage: 'linear-gradient(rgba(250, 204, 21, 0.6), rgba(251, 146, 60, 0.6)), url(https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1200&h=400&fit=crop)'}}
    >
      <div className='max-w-2xl mx-auto relative z-10'>
        <h2 className='text-4xl font-syne font-bold mb-4 text-white'>Bundle Deals</h2>
        <p className='text-3xl font-syne font-bold mb-2 text-white'>Buy Bundle and Get 25% Discount</p>
        <p className='text-white mb-8 font-sans'>
          Combine any 3 or more items and save big on your order
        </p>
        <Button variant='primary' size='lg' className='bg-white text-yellow-600 hover:bg-gray-100 font-bold'>
          Shop Bundles Now
        </Button>
      </div>
    </motion.section>
  );
};
