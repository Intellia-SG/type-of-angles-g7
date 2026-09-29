import React from 'react';

/**
 * StarRating Component
 */
export function StarRating({ stars = 0, max = 3, size = 'md' }) {
  const sizeClasses = {
    sm: 'text-sm gap-0.5',
    md: 'text-base gap-1',
    lg: 'text-xl gap-1.5'
  };

  return (
    <div className={`flex items-center ${sizeClasses[size] || sizeClasses.md} select-none`}>
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={`${
            i < stars
              ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]'
              : 'text-white/20'
          } font-black`}
        >
          ★
        </span>
      ))}
    </div>
  );
}
