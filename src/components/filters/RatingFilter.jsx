import React from 'react';

export const RatingFilter = ({ minRating, onChange }) => {
  return (
    <div className='p-4 border border-gray-200 rounded-lg'>
      <h3 className='font-bold mb-4'>Rating</h3>
      <div className='space-y-2'>
        {[5, 4, 3, 2, 1].map((rating) => (
          <label key={rating} className='flex items-center'>
            <input
              type='radio'
              name='rating'
              value={rating}
              checked={minRating === rating}
              onChange={(e) => onChange(parseInt(e.target.value))}
              className='mr-2'
            />
            <span className='text-yellow-400'>{'★'.repeat(rating)}</span>
            <span className='ml-2 text-sm'>& up</span>
          </label>
        ))}
        <label className='flex items-center'>
          <input
            type='radio'
            name='rating'
            value={0}
            checked={minRating === 0}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className='mr-2'
          />
          <span>All Ratings</span>
        </label>
      </div>
    </div>
  );
};
