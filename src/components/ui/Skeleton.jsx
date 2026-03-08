import React from 'react';

export const Skeleton = ({ width = 'w-full', height = 'h-4', className = '' }) => {
  return (
    <div
      className={`${width} ${height} bg-gray-200 rounded-lg animate-pulse ${className}`}
    />
  );
};
