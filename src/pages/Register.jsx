import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Link } from 'react-router-dom';

export const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Account created successfully!');
  };

  return (
    <main className='min-h-screen flex items-center justify-center py-12 bg-gray-50'>
      <div className='max-w-md w-full bg-white p-8 rounded-lg border border-gray-200'>
        <h1 className='text-3xl font-bold mb-8 text-center'>Create Account</h1>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <Input
              name='firstName'
              placeholder='First Name'
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <Input
              name='lastName'
              placeholder='Last Name'
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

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

          <Input
            type='password'
            name='confirmPassword'
            placeholder='Confirm Password'
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <Button type='submit' variant='primary' size='lg' className='w-full mt-6'>
            Create Account
          </Button>

          <div className='text-center text-sm text-gray-600'>
            Already have an account?{' '}
            <Link to='/login' className='text-blue-600 hover:text-blue-800'>
              Sign in here
            </Link>
          </div>
        </form>

        <div className='mt-6 pt-6 border-t border-gray-200 text-sm text-gray-600 text-center'>
          By creating an account, you agree to our{' '}
          <a href='#terms' className='text-blue-600 hover:text-blue-800'>
            Terms of Service
          </a>
        </div>
      </div>
    </main>
  );
};
