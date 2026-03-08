import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className='min-h-screen bg-gray-50'>
      <div className='relative h-80 rounded-lg overflow-hidden mb-12 mx-4'>
        <img
          src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=500&fit=crop'
          alt='Contact BLUEROCK RETAIL LLC'
          loading='lazy'
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=500&fit=crop'; }}
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-r from-green-900/60 to-teal-900/60 flex items-center justify-center'>
          <div className='text-center text-white'>
            <h1 className='text-5xl font-bold mb-4'>Contact Us</h1>
            <p className='text-xl text-green-100'>We're here to help</p>
          </div>
        </div>
      </div>

      <div className='max-w-4xl mx-auto px-4 py-12'>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          {/* Contact Info */}
          <div className='space-y-8'>
            <div>
              <h2 className='text-2xl font-bold mb-4'>Get In Touch</h2>
              <p className='text-gray-600 mb-6'>
                We'd love to hear from you. Send us a message and we'll respond as soon as
                possible.
              </p>
            </div>

            <div className='space-y-4'>
              <div>
                <h3 className='font-bold text-lg mb-2'>Email</h3>
                <a
                  href='mailto:bluerockretailllc@gmail.com'
                  className='text-blue-600 hover:text-blue-800'
                >
                  bluerockretailllc@gmail.com
                </a>
              </div>

              <div>
                <h3 className='font-bold text-lg mb-2'>Address</h3>
                <p className='text-blue-600'>32778</p>
              </div>

              <div>
                <h3 className='font-bold text-lg mb-2'>Phone</h3>
                <a
                  href='tel:+12896241291'
                  className='text-blue-600 hover:text-blue-800'
                >
                  +1 289-624-1291
                </a>
              </div>

              <div>
                <h3 className='font-bold text-lg mb-2'>Business Hours</h3>
                <p className='text-gray-600'>Monday - Friday: 9 AM - 6 PM EST</p>
                <p className='text-gray-600'>Saturday - Sunday: 10 AM - 4 PM EST</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='bg-white p-8 rounded-lg border border-gray-200'>
            <form onSubmit={handleSubmit} className='space-y-4'>
              <Input
                name='name'
                placeholder='Your Name'
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                type='email'
                name='email'
                placeholder='Your Email'
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Input
                name='subject'
                placeholder='Subject'
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <textarea
                name='message'
                placeholder='Your Message'
                value={formData.message}
                onChange={handleChange}
                required
                rows='6'
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
              <Button type='submit' variant='primary' size='lg' className='w-full'>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};
