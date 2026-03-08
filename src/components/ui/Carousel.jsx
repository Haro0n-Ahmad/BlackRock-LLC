import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Carousel = ({ items, autoplay = true, interval = 5000 }) => {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoplay, interval, items.length]);

  const next = () => setCurrent((prev) => (prev + 1) % items.length);
  const prev = () => setCurrent((prev) => (prev - 1 + items.length) % items.length);

  return (
    <div className='relative w-full overflow-hidden rounded-lg'>
      <AnimatePresence mode='wait'>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className='w-full'
        >
          {items[current]}
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prev}
        className='absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 rounded-full p-2 z-10'
      >
        ❮
      </button>
      <button
        onClick={next}
        className='absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 rounded-full p-2 z-10'
      >
        ❯
      </button>

      <div className='flex gap-2 justify-center mt-4'>
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? 'bg-blue-600 w-8' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
