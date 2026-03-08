import React from 'react';

export const SortDropdown = ({ value, onChange }) => {
  return (
    <div>
      <label className='text-sm font-medium mr-2'>Sort by:</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='px-3 py-2 border border-gray-300 rounded-lg'
      >
        <option value='newest'>Newest</option>
        <option value='price-low'>Price: Low to High</option>
        <option value='price-high'>Price: High to Low</option>
        <option value='rating'>Highest Rated</option>
      </select>
    </div>
  );
};
