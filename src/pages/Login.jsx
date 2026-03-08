import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Link } from 'react-router-dom';

export const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login successful!');
  };

  return (
    <main className='min-h-screen flex items-center justify-center py-12 bg-gray-50'>
      <div className='max-w-md w-full bg-white p-8 rounded-lg border border-gray-200'>
        <h1 className='text-3xl font-bold mb-8 text-center'>Sign In</h1>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <Input
            type='email'
            name='email'
            placeholder='Email Address'
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            type='password'
            name='password'
            placeholder='Password'
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button type='submit' variant='primary' size='lg' className='w-full'>
            Sign In
          </Button>

          <div className='text-center text-sm text-gray-600'>
            Don't have an account?{' '}
            <Link to='/register' className='text-blue-600 hover:text-blue-800'>
              Create one here
            </Link>
          </div>

          <div className='text-center text-sm'>
            <a href='#forgot' className='text-blue-600 hover:text-blue-800'>
              Forgot Password?
            </a>
          </div>
        </form>

        <div className='mt-6 pt-6 border-t border-gray-200'>
          <Link to='/shop'>
            <Button variant='secondary' size='lg' className='w-full'>
              Continue as Guest
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};
