import React from 'react';
import { motion } from 'framer-motion';

export const Toast = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      className='fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg'
    >
      {message}
    </motion.div>
  );
};
