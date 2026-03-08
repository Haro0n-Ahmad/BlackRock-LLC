import React from 'react';
import { formatPrice } from '../../utils/formatPrice';

export const ProductInfo = ({ product }) => {
  const [quantity, setQuantity] = React.useState(1);

  return (
    <div>
      <h1 className='text-3xl font-bold mb-2'>{product.name}</h1>
      
      <div className='flex items-center gap-2 mb-4'>
        <div className='flex items-center'>
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
            >
              ★
            </span>
          ))}
        </div>
        <span className='text-gray-600 text-sm'>({product.reviews} reviews)</span>
      </div>

      <div className='flex items-baseline gap-3 mb-6'>
        <span className='text-4xl font-bold text-blue-600'>
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className='text-xl text-gray-500 line-through'>
            {formatPrice(product.originalPrice)}
          </span>
        )}
      </div>

      <div className='mb-6'>
        <p className='text-gray-700'>{product.description}</p>
      </div>

      <div className='mb-6'>
        <span
          className={`inline-block px-4 py-2 rounded-lg text-white ${
            product.inStock ? 'bg-green-500' : 'bg-red-500'
          }`}
        >
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      <div className='space-y-4'>
        <div className='flex items-center gap-4'>
          <label className='font-semibold'>Quantity:</label>
          <div className='flex items-center border border-gray-300 rounded-lg'>
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className='px-4 py-2 hover:bg-gray-100'
            >
              −
            </button>
            <input
              type='number'
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className='w-12 text-center py-2 border-l border-r'
            />
            <button
              onClick={() => setQuantity(quantity + 1)}
              className='px-4 py-2 hover:bg-gray-100'
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
