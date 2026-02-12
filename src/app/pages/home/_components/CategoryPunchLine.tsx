import React, { memo } from 'react'

const CategoryPunchLine = () => {
  return (
    <div className="flex flex-col w-full py-8 space-y-3 justify-center items-center mb-6">
      <h1 className="text-center w-full text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight">
        Unleash Your Creativity with V-Stocks!
      </h1>
      <p className="text-center w-full text-base sm:text-lg md:text-xl px-4 sm:px-8 max-w-2xl font-normal text-[var(--color-text-primary)] leading-relaxed">
        Where Ideas Come to Life — Your One Stop Destination for Stunning Visual Content
      </p>
    </div>
  );
};

export default memo(CategoryPunchLine);