import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProductGrid } from '../components/product/ProductGrid';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { Button } from '../components/ui/Button';

export const Category = () => {
  const { categoryName } = useParams();

  // Find category details
  const category = categories.find((cat) => cat.slug === categoryName);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    return products.filter((p) => p.category === categoryName);
  }, [categoryName]);

  if (!category) {
    return (
      <main className='min-h-screen py-12'>
        <div className='max-w-7xl mx-auto px-4 text-center'>
          <h1 className='text-3xl font-bold mb-4'>Category Not Found</h1>
          <p className='text-gray-600 mb-8'>Sorry, we couldn't find that category.</p>
          <Link to='/shop'>
            <Button variant='primary' size='lg'>
              Back to Shop
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className='min-h-screen bg-gray-50 py-12'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Header */}
        <div className='mb-12'>
          <div className='flex items-center gap-4 mb-4'>
            <img
              src={category.image}
              alt={category.name}
              className='w-24 h-24 object-cover rounded-lg'
            />
            <div>
              <h1 className='text-4xl font-bold'>{category.name}</h1>
              <p className='text-gray-600'>
                {filteredProducts.length} products available
              </p>
            </div>
          </div>
        </div>

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className='text-center py-12'>
            <p className='text-gray-600 text-lg mb-4'>
              No products found in this category.
            </p>
            <Link to='/shop'>
              <Button variant='secondary' size='lg'>
                Continue Shopping
              </Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};
