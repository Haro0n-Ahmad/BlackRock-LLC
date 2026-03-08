import React from 'react';
import { categories } from '../../data/categories';

export const CategoryFilter = ({ selected, onChange }) => {
  return (
    <div className='p-4 border border-gray-200 rounded-lg'>
      <h3 className='font-bold mb-4'>Categories</h3>
      <div className='space-y-2'>
        <label className='flex items-center'>
          <input
            type='radio'
            name='category'
            value=''
            checked={selected === ''}
            onChange={(e) => onChange(e.target.value)}
            className='mr-2'
          />
          <span>All Categories</span>
        </label>
        {categories.map((cat) => (
          <label key={cat.id} className='flex items-center'>
            <input
              type='radio'
              name='category'
              value={cat.slug}
              checked={selected === cat.slug}
              onChange={(e) => onChange(e.target.value)}
              className='mr-2'
            />
            <span>{cat.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
