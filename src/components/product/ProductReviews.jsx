import React from 'react';
import { reviews } from '../../data/reviews';

export const ProductReviews = ({ productId }) => {
  const productReviews = reviews.filter((r) => r.productId === productId);

  return (
    <div className='space-y-6'>
      <h3 className='text-2xl font-bold'>Customer Reviews</h3>
      {productReviews.length === 0 ? (
        <p className='text-gray-600'>No reviews yet. Be the first to review!</p>
      ) : (
        <div className='space-y-4'>
          {productReviews.map((review) => (
            <div key={review.id} className='border-l-4 border-blue-600 pl-4'>
              <div className='flex justify-between items-start mb-2'>
                <div>
                  <h4 className='font-semibold'>{review.author}</h4>
                  <p className='text-sm text-gray-600'>{review.date}</p>
                </div>
                <span className='text-yellow-400'>
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </span>
              </div>
              <h5 className='font-semibold mb-1'>{review.title}</h5>
              <p className='text-gray-700'>{review.content}</p>
              {review.verified && (
                <p className='text-sm text-green-600 mt-2'>✓ Verified Purchase</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
