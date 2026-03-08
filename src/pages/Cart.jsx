import React from 'react';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice } from '../utils/formatPrice';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    window.location.href = '/checkout';
  };

  if (cart.items.length === 0) {
    return (
      <main className='min-h-screen py-12'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='text-center py-12'>
            <div className='text-7xl mb-4'>🛒</div>
            <h1 className='text-3xl font-bold mb-4'>Your Cart is Empty</h1>
            <p className='text-gray-600 mb-8'>
              Looks like you haven't added anything yet. Start shopping now!
            </p>
            <Link to='/shop'>
              <Button variant='primary' size='lg'>
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className='min-h-screen py-12'>
      <div className='max-w-7xl mx-auto px-4'>
        <h1 className='text-4xl font-bold mb-8'>Shopping Cart</h1>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Items */}
          <div className='lg:col-span-2 space-y-4'>
            {cart.items.map((item) => (
              <div key={item.id} className='bg-white p-4 rounded-lg border border-gray-200 flex gap-4'>
                <img
                  src={item.image}
                  alt={item.name}
                  className='w-24 h-24 object-cover rounded'
                />
                <div className='flex-1'>
                  <h3 className='font-semibold'>{item.name}</h3>
                  <p className='text-blue-600 font-bold'>{formatPrice(item.price)}</p>

                  <div className='flex items-center gap-2 mt-4'>
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className='px-3 py-1 bg-gray-200 rounded'
                    >
                      −
                    </button>
                    <span className='w-8 text-center'>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className='px-3 py-1 bg-gray-200 rounded'
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className='ml-auto text-red-600 hover:text-red-700 text-sm'
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className='text-right'>
                  <p className='font-bold'>{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className='bg-white p-6 rounded-lg border border-gray-200 h-fit'>
            <h2 className='text-2xl font-bold mb-6'>Order Summary</h2>

            <div className='space-y-4 mb-6 pb-6 border-b border-gray-200'>
              <div className='flex justify-between'>
                <span>Subtotal</span>
                <span>{formatPrice(cart.total)}</span>
              </div>
              <div className='flex justify-between'>
                <span>Shipping</span>
                <span className='text-green-600 font-semibold'>FREE</span>
              </div>
              <div className='flex justify-between'>
                <span>Tax</span>
                <span>{formatPrice(cart.total * 0.1)}</span>
              </div>
            </div>

            <div className='flex justify-between text-xl font-bold mb-6'>
              <span>Total</span>
              <span>{formatPrice(cart.total * 1.1)}</span>
            </div>

            <Link to='/checkout' className='w-full block mb-3'>
              <Button variant='primary' size='lg' className='w-full'>
                Proceed to Checkout
              </Button>
            </Link>

            <Button
              variant='secondary'
              size='lg'
              className='w-full'
              onClick={() => window.history.back()}
            >
              Continue Shopping
            </Button>

            <button
              onClick={clearCart}
              className='w-full mt-3 text-red-600 hover:text-red-700 text-sm font-medium'
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
