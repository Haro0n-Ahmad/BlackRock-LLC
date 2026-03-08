import React from 'react';
import { useWishlist } from '../hooks/useWishlist';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export const Wishlist = () => {
  const { wishlist } = useWishlist();

  if (wishlist.items.length === 0) {
    return (
      <main className='min-h-screen py-12'>
        <div className='max-w-7xl mx-auto px-4 text-center'>
          <div className='text-7xl mb-4'>❤️</div>
          <h1 className='text-3xl font-bold mb-4'>Your Wishlist is Empty</h1>
          <p className='text-gray-600 mb-8'>
            Add items to your wishlist to save them for later.
          </p>
          <Link to='/shop'>
            <Button variant='primary' size='lg'>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className='min-h-screen py-12'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-4xl font-bold mb-8'>My Wishlist ({wishlist.items.length})</h1>
        <ProductGrid products={wishlist.items} />
      </div>
    </main>
  );
};
