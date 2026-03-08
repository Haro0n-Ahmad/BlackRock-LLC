import React from 'react';
import { Accordion } from '../ui/Accordion';

export const ProductTabs = ({ product }) => {
  const items = [
    {
      title: 'Description',
      content: product.description || 'No description available.',
    },
    {
      title: 'Specifications',
      content: (
        <div className='space-y-2'>
          <p>
            <strong>Category:</strong> {product.category}
          </p>
          <p>
            <strong>Rating:</strong> {product.rating} out of 5
          </p>
          <p>
            <strong>Reviews:</strong> {product.reviews}
          </p>
          <p>
            <strong>SKU:</strong> {product.id}
          </p>
        </div>
      ),
    },
    {
      title: 'Shipping Info',
      content: (
        <div className='space-y-2'>
          <p>
            <strong>Shipping:</strong> Free shipping on orders over $50
          </p>
          <p>
            <strong>Delivery:</strong> 3-5 business days
          </p>
          <p>
            <strong>Returns:</strong> 30-day return policy
          </p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};
