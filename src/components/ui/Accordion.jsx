import React from 'react';
import { motion } from 'framer-motion';

export const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = React.useState(0);

  return (
    <div className='space-y-4'>
      {items.map((item, index) => (
        <div key={index} className='border border-gray-200 rounded-lg'>
          <motion.button
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            className='w-full p-4 text-left font-semibold hover:bg-gray-50 transition-colors'
          >
            <div className='flex justify-between items-center'>
              <span>{item.title}</span>
              <motion.span
                animate={{ rotate: openIndex === index ? 180 : 0 }}
              >
                ▼
              </motion.span>
            </div>
          </motion.button>
          <motion.div
            initial={false}
            animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className='overflow-hidden'
          >
            <div className='p-4 border-t border-gray-200 text-gray-700'>
              {item.content}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};
