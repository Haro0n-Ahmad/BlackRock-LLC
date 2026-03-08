import React from 'react';
import { Hero } from '../components/home/Hero';
import { CategoriesGrid } from '../components/home/CategoriesGrid';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { WeeklyDeals } from '../components/home/WeeklyDeals';
import { BundleOffer } from '../components/home/BundleOffer';

export const Home = () => {
  return (
    <main className='min-h-screen'>
      <Hero />
      <div className='max-w-7xl mx-auto px-4'>
        <CategoriesGrid />
        <FeaturedProducts />
        <BundleOffer />
        <WeeklyDeals />
      </div>
    </main>
  );
};
