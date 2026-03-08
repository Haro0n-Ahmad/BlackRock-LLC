import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { motion } from 'framer-motion';

export const Checkout = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      alert('Order placed successfully!');
    }
  };

  const steps = [
    { number: 1, title: 'Customer Info' },
    { number: 2, title: 'Shipping' },
    { number: 3, title: 'Payment' },
    { number: 4, title: 'Review' },
  ];

  return (
    <main className='min-h-screen bg-gray-50 py-12'>
      <div className='max-w-4xl mx-auto px-4'>
        <h1 className='text-4xl font-bold mb-8'>Checkout</h1>

        {/* Progress */}
        <div className='flex justify-between mb-12'>
          {steps.map((s) => (
            <div key={s.number} className='flex-1'>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 mx-auto ${
                  step >= s.number
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {s.number}
              </motion.div>
              <p className='text-sm text-center text-gray-600'>{s.title}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className='bg-white p-8 rounded-lg border border-gray-200'>
          {/* Step 1: Customer Info */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className='space-y-4'
            >
              <h2 className='text-2xl font-bold mb-6'>Customer Information</h2>
              <div className='grid grid-cols-2 gap-4'>
                <Input
                  name='firstName'
                  placeholder='First Name'
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  name='lastName'
                  placeholder='Last Name'
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <Input
                type='email'
                name='email'
                placeholder='Email'
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <Input
                type='tel'
                name='phone'
                placeholder='Phone Number'
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </motion.div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className='space-y-4'
            >
              <h2 className='text-2xl font-bold mb-6'>Shipping Address</h2>
              <Input
                name='address'
                placeholder='Address'
                value={formData.address}
                onChange={handleInputChange}
                required
              />
              <div className='grid grid-cols-2 gap-4'>
                <Input
                  name='city'
                  placeholder='City'
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  name='state'
                  placeholder='State'
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <Input
                name='zip'
                placeholder='ZIP Code'
                value={formData.zip}
                onChange={handleInputChange}
                required
              />
            </motion.div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className='space-y-4'
            >
              <h2 className='text-2xl font-bold mb-6'>Payment Method</h2>
              <Input
                name='cardNumber'
                placeholder='Card Number'
                value={formData.cardNumber}
                onChange={handleInputChange}
                required
              />
              <div className='grid grid-cols-2 gap-4'>
                <Input
                  name='cardExpiry'
                  placeholder='MM/YY'
                  value={formData.cardExpiry}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  name='cardCVC'
                  placeholder='CVC'
                  value={formData.cardCVC}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </motion.div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className='space-y-6'
            >
              <h2 className='text-2xl font-bold mb-6'>Order Review</h2>
              <div className='space-y-4'>
                <div>
                  <h3 className='font-bold text-lg mb-2'>Customer Info</h3>
                  <p>
                    {formData.firstName} {formData.lastName}
                  </p>
                  <p>{formData.email}</p>
                  <p>{formData.phone}</p>
                </div>
                <div>
                  <h3 className='font-bold text-lg mb-2'>Shipping Address</h3>
                  <p>{formData.address}</p>
                  <p>
                    {formData.city}, {formData.state} {formData.zip}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Buttons */}
          <div className='flex gap-4 mt-8'>
            {step > 1 && (
              <Button
                type='button'
                variant='secondary'
                size='lg'
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
            )}
            <Button
              type='submit'
              variant='primary'
              size='lg'
              className='flex-1'
            >
              {step === 4 ? 'Place Order' : 'Next'}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
};
