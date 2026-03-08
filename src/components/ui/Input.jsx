import React from 'react';

export const Input = ({
  type = 'text',
  placeholder = '',
  className = '',
  ...props
}) => {
  const baseStyles = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all';

  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`${baseStyles} ${className}`}
      {...props}
    />
  );
};
