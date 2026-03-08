import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContext } from 'react';
import { UIContext } from '../../context/UIContext';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen } = useContext(UIContext);
  const { cart, removeFromCart, updateQuantity } = useCart();

  if (!isCartOpen) return null;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className='fixed inset-0 bg-black/50 z-40'
          />
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className='fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-lg z-50 flex flex-col'
          >
            {/* Header */}
            <div className='p-4 border-b border-gray-200'>
              <div className='flex justify-between items-center'>
                <h2 className='text-2xl font-bold'>Shopping Cart</h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className='text-gray-500 hover:text-gray-700 text-2xl'
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Items */}
            <div className='flex-1 overflow-y-auto p-4'>
              {cart.items.length === 0 ? (
                <div className='flex flex-col items-center justify-center h-full gap-4'>
                  <div className='text-5xl'>🛒</div>
                  <p className='text-gray-600'>Your cart is empty</p>
                  <Link to='/shop' onClick={() => setIsCartOpen(false)}>
                    <Button variant='primary' size='md'>
                      Start Shopping
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className='space-y-4'>
                  {cart.items.map((item) => (
                    <div
                      key={item.id}
                      className='flex gap-4 p-3 border border-gray-200 rounded-lg'
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className='w-20 h-20 object-cover rounded'
                      />
                      <div className='flex-1'>
                        <h3 className='font-semibold text-sm'>{item.name}</h3>
                        <p className='text-blue-600 font-bold'>
                          {formatPrice(item.price)}
                        </p>
                        <div className='flex items-center gap-2 mt-2'>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, Math.max(1, item.quantity - 1))
                            }
                            className='px-2 py-1 bg-gray-200 rounded'
                          >
                            −
                          </button>
                          <span className='w-6 text-center'>{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className='px-2 py-1 bg-gray-200 rounded'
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
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className='p-4 border-t border-gray-200 space-y-4'>
                <div className='flex justify-between items-center text-lg font-bold'>
                  <span>Total:</span>
                  <span>{formatPrice(cart.total)}</span>
                </div>
                <Link to='/checkout' onClick={() => setIsCartOpen(false)} className='w-full'>
                  <Button variant='primary' size='lg' className='w-full'>
                    Checkout
                  </Button>
                </Link>
                <Link to='/shop' onClick={() => setIsCartOpen(false)} className='w-full'>
                  <Button variant='secondary' size='lg' className='w-full'>
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
