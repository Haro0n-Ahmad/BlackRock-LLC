import React, { useState, useMemo } from 'react';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductGallery } from '../components/product/ProductGallery';
import { PriceFilter } from '../components/filters/PriceFilter';
import { CategoryFilter } from '../components/filters/CategoryFilter';
import { RatingFilter } from '../components/filters/RatingFilter';
import { SortDropdown } from '../components/filters/SortDropdown';
import { products } from '../data/products';
import { filterProducts } from '../utils/filterProducts';

export const Shop = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: 0,
    maxPrice: 999,
    minRating: 0,
    sort: 'newest',
  });

  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters);
  }, [filters]);

  return (
    <main className='min-h-screen bg-gray-50 py-8'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-4xl font-bold mb-8'>Shop All Products</h1>

        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
          {/* Filters */}
          <aside className='space-y-4'>
            <PriceFilter
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              onChangeMin={(v) => setFilters({ ...filters, minPrice: v })}
              onChangeMax={(v) => setFilters({ ...filters, maxPrice: v })}
            />
            <CategoryFilter
              selected={filters.category}
              onChange={(cat) => setFilters({ ...filters, category: cat })}
            />
            <RatingFilter
              minRating={filters.minRating}
              onChange={(rating) => setFilters({ ...filters, minRating: rating })}
            />
          </aside>

          {/* Products */}
          <div className='lg:col-span-3'>
            <div className='flex justify-between items-center mb-6'>
              <p className='text-gray-600'>Showing {filteredProducts.length} products</p>
              <SortDropdown
                value={filters.sort}
                onChange={(sort) => setFilters({ ...filters, sort })}
              />
            </div>
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>
    </main>
  );
};
