import React from 'react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export const Account = () => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  if (!isLoggedIn) {
    return (
      <main className='min-h-screen py-12'>
        <div className='max-w-md mx-auto px-4'>
          <h1 className='text-3xl font-bold mb-8 text-center'>My Account</h1>

          <div className='bg-white p-8 rounded-lg border border-gray-200 space-y-6'>
            <p className='text-gray-600'>You are not logged in.</p>

            <div className='space-y-4'>
              <Link to='/login' className='block'>
                <Button variant='primary' size='lg' className='w-full'>
                  Sign In
                </Button>
              </Link>

              <Link to='/register' className='block'>
                <Button variant='secondary' size='lg' className='w-full'>
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className='min-h-screen py-12'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-3xl font-bold mb-8'>My Account</h1>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='bg-white p-6 rounded-lg border border-gray-200'>
            <h2 className='text-xl font-bold mb-4'>Orders</h2>
            <p className='text-gray-600 mb-4'>View and track your orders</p>
            <Button variant='secondary' size='md' className='w-full'>
              View Orders
            </Button>
          </div>

          <div className='bg-white p-6 rounded-lg border border-gray-200'>
            <h2 className='text-xl font-bold mb-4'>Profile Settings</h2>
            <p className='text-gray-600 mb-4'>Manage your account information</p>
            <Button variant='secondary' size='md' className='w-full'>
              Edit Profile
            </Button>
          </div>

          <div className='bg-white p-6 rounded-lg border border-gray-200'>
            <h2 className='text-xl font-bold mb-4'>Help & Support</h2>
            <p className='text-gray-600 mb-4'>Contact our support team</p>
            <Link to='/contact'>
              <Button variant='secondary' size='md' className='w-full'>
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
