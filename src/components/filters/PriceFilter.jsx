import React from 'react';

export const PriceFilter = ({ minPrice, maxPrice, onChangeMin, onChangeMax }) => {
  return (
    <div className='p-4 border border-gray-200 rounded-lg'>
      <h3 className='font-bold mb-4'>Price Range</h3>
      <div className='space-y-4'>
        <div>
          <label className='text-sm font-medium'>Min Price</label>
          <input
            type='number'
            value={minPrice || ''}
            onChange={(e) => onChangeMin(e.target.value)}
            placeholder='$0'
            className='w-full px-3 py-2 border border-gray-300 rounded-lg'
          />
        </div>
        <div>
          <label className='text-sm font-medium'>Max Price</label>
          <input
            type='number'
            value={maxPrice || ''}
            onChange={(e) => onChangeMax(e.target.value)}
            placeholder='$999'
            className='w-full px-3 py-2 border border-gray-300 rounded-lg'
          />
        </div>
      </div>
    </div>
  );
};
