import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const About = () => {
  return (
    <main className='min-h-screen'>
      <div className='relative h-80 rounded-lg overflow-hidden mb-12'>
        <img
          src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=500&fit=crop'
          alt='About BLUEROCK RETAIL LLC'
          loading='lazy'
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=500&fit=crop'; }}
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-r from-blue-900/60 to-purple-900/60 flex items-center justify-center'>
          <div className='text-center text-white'>
            <h1 className='text-5xl font-bold mb-4'>About BLUEROCK RETAIL LLC</h1>
            <p className='text-xl text-blue-100'>Your trusted online retail destination</p>
          </div>
        </div>
      </div>

      <div className='max-w-4xl mx-auto px-4 py-12'>
        {/* Logo Section */}
        <div className='text-center mb-12'>
          <img 
            src='/logo.svg' 
            alt='BLUEROCK RETAIL LLC Logo' 
            className='w-24 h-24 mx-auto mb-4'
          />
          <h2 className='text-3xl font-bold text-gray-900'>BLUEROCK RETAIL LLC</h2>
          <p className='text-gray-600 mt-2'>Your Trusted Online Retail Destination</p>
        </div>

        <div className='space-y-8 text-gray-700 text-lg'>
          <section>
            <h2 className='text-2xl font-bold mb-4'>Our Mission</h2>
            <p>
              At BLUEROCK RETAIL LLC, our mission is to provide high-quality products at
              unbeatable prices while delivering exceptional customer service. We believe
              shopping should be convenient, affordable, and enjoyable for everyone.
            </p>
          </section>

          <section>
            <h2 className='text-2xl font-bold mb-4'>Who We Are</h2>
            <p>
              BLUEROCK RETAIL LLC is a comprehensive online retail store dedicated
              to bringing you everything you need for your household, garden, office, and more.
              We carefully curate our product selection to ensure quality and value in every
              category.
            </p>
          </section>

          <section>
            <h2 className='text-2xl font-bold mb-4'>Why Choose Us</h2>
            <ul className='list-disc list-inside space-y-2'>
              <li>Wide selection of products across 14+ categories</li>
              <li>Competitive pricing and frequent discounts</li>
              <li>Fast and free shipping on orders over $50</li>
              <li>30-day money-back guarantee</li>
              <li>Excellent customer support</li>
              <li>Secure and easy checkout</li>
            </ul>
          </section>

          <section>
            <h2 className='text-2xl font-bold mb-4'>Company Information</h2>
            <div className='space-y-2 mb-8'>
              <p>
                <strong>Company Name:</strong> BLUEROCK RETAIL LLC
              </p>
              <p>
                <strong>Company Type:</strong> USA LLC
              </p>
              <p>
                <strong>EIN:</strong> 30-1463497
              </p>
              <p>
                <strong>Address:</strong> 32778
              </p>
              <p>
                <strong>Contact Email:</strong> bluerockretailllc@gmail.com
              </p>
            </div>
          </section>
          <section>
            <h2 className='text-2xl font-bold mb-4'>Contact Us</h2>
            <p className='mb-4'>
              Have questions? We'd love to hear from you!
            </p>
            <div className='space-y-2'>
              <p>
                <strong>Email:</strong> bluerockretailllc@gmail.com
              </p>
              <p>
                <strong>Phone:</strong> +1 289-624-1291
              </p>
            </div>
          </section>

          <div className='text-center mt-12'>
            <Link to='/shop'>
              <Button variant='primary' size='lg'>
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
