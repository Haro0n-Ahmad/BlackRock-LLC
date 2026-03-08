import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';

export const CategoriesGrid = () => {
  return (
    <section id='categories' className='py-12 px-4'>
      <div className='rounded-lg p-8 mb-12 overflow-hidden relative bg-cover bg-center' style={{backgroundImage: 'linear-gradient(rgba(79, 70, 229, 0.5), rgba(147, 51, 234, 0.5)), url(https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=300&fit=crop)'}}>
        <div className='relative z-10'>
          <h2 className='text-4xl font-syne font-bold mb-2 text-white'>Shop by Categories</h2>
          <p className='text-indigo-100 text-lg font-sans'>Explore thousands of products across all categories</p>
        </div>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto'>
        {categories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <Link to={`/category/${category.slug}`} className='relative rounded-lg overflow-hidden group cursor-pointer h-48 block'>
              <img
                src={category.image}
                alt={category.name}
                loading='lazy'
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'; }}
                className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
              />
              <div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all flex flex-col items-center justify-center'>
                <h3 className='text-white font-syne font-bold text-lg'>{category.name}</h3>
                <p className='text-white text-sm font-sans'>{category.productCount} products</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
