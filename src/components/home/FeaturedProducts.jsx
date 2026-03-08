import React from 'react';
import { ProductGrid } from '../product/ProductGrid';
import { products } from '../../data/products';

export const FeaturedProducts = () => {
  const featured = products.filter((p) => p.featured).length > 0 
    ? products.filter((p) => p.featured).slice(0, 12)
    : products.slice(0, 12);

  return (
    <section className='py-12 px-4'>
      <div className='rounded-lg p-8 mb-8 overflow-hidden relative bg-cover bg-center' style={{backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.6), rgba(147, 51, 234, 0.6)), url(https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=300&fit=crop)'}}>
        <h2 className='text-4xl font-syne font-bold mb-2 text-white relative z-10'>⭐ Featured Products</h2>
        <p className='text-blue-100 text-lg font-sans relative z-10'>Handpicked collection of bestsellers</p>
      </div>
      <ProductGrid products={featured} />
    </section>
  );
};
